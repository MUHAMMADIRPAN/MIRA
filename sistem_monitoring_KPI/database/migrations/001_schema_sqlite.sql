-- SIMON KPI Schema Migration (SQLite 3 - Instant Local Demo / Testing)
PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS study_programs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    code VARCHAR(20) NOT NULL UNIQUE,
    name VARCHAR(120) NOT NULL
);

CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    role VARCHAR(30) NOT NULL CHECK (role IN ('admin', 'lecturer', 'industry_supervisor', 'student')),
    full_name VARCHAR(120) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    whatsapp_number VARCHAR(30) NULL,
    wa_opt_in INTEGER NOT NULL DEFAULT 1,
    password_hash VARCHAR(255) NOT NULL,
    is_active INTEGER NOT NULL DEFAULT 0,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS students (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,
    nim VARCHAR(30) NOT NULL UNIQUE,
    study_program_id INTEGER NOT NULL REFERENCES study_programs(id),
    registration_status VARCHAR(30) NOT NULL DEFAULT 'pending_verification'
        CHECK (registration_status IN ('pending_verification', 'returned', 'rejected', 'approved')),
    verification_note TEXT NULL
);

CREATE TABLE IF NOT EXISTS lecturers (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,
    nidn VARCHAR(30) NOT NULL UNIQUE,
    study_program_id INTEGER NOT NULL REFERENCES study_programs(id)
);

CREATE TABLE IF NOT EXISTS institutions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name VARCHAR(150) NOT NULL,
    address TEXT NULL,
    city VARCHAR(80) NULL,
    contact_phone VARCHAR(30) NULL
);

CREATE TABLE IF NOT EXISTS industry_supervisors (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,
    institution_id INTEGER NOT NULL REFERENCES institutions(id),
    position VARCHAR(100) NULL
);

CREATE TABLE IF NOT EXISTS kpi_periods (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name VARCHAR(100) NOT NULL,
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    journal_deadline_time VARCHAR(8) NOT NULL DEFAULT '17:00:00',
    is_active INTEGER NOT NULL DEFAULT 1
);

CREATE TABLE IF NOT EXISTS kpi_placements (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    student_id INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
    period_id INTEGER NOT NULL REFERENCES kpi_periods(id),
    proposed_institution_id INTEGER NULL REFERENCES institutions(id),
    proposed_institution_name VARCHAR(150) NULL,
    assigned_institution_id INTEGER NULL REFERENCES institutions(id),
    academic_supervisor_id INTEGER NULL REFERENCES lecturers(id),
    industry_supervisor_id INTEGER NULL REFERENCES industry_supervisors(id),
    status VARCHAR(30) NOT NULL DEFAULT 'proposed'
        CHECK (status IN ('proposed', 'reassigned', 'active', 'completed', 'cancelled')),
    extended_until DATE NULL,
    completed_at TIMESTAMP NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    UNIQUE (student_id, period_id)
);

CREATE TABLE IF NOT EXISTS daily_journals (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    placement_id INTEGER NOT NULL REFERENCES kpi_placements(id) ON DELETE CASCADE,
    journal_date DATE NOT NULL,
    activity_summary TEXT NOT NULL,
    status VARCHAR(30) NOT NULL DEFAULT 'draft'
        CHECK (status IN ('draft', 'submitted', 'revision_required', 'verified')),
    revision_note TEXT NULL,
    submitted_at TIMESTAMP NULL,
    verified_at TIMESTAMP NULL,
    verified_by_lecturer_id INTEGER NULL REFERENCES lecturers(id),
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    UNIQUE (placement_id, journal_date)
);

CREATE TABLE IF NOT EXISTS attendances (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    placement_id INTEGER NOT NULL REFERENCES kpi_placements(id) ON DELETE CASCADE,
    attendance_date DATE NOT NULL,
    check_in_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    status VARCHAR(20) NOT NULL DEFAULT 'hadir'
        CHECK (status IN ('hadir', 'izin', 'sakit', 'alpa')),
    notes TEXT NULL,
    latitude REAL NULL,
    longitude REAL NULL,
    validated_by_industry_id INTEGER NULL REFERENCES industry_supervisors(id),
    UNIQUE (placement_id, attendance_date)
);

CREATE TABLE IF NOT EXISTS industry_monitorings (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    placement_id INTEGER NOT NULL REFERENCES kpi_placements(id) ON DELETE CASCADE,
    industry_supervisor_id INTEGER NOT NULL REFERENCES industry_supervisors(id),
    monitored_at DATE NOT NULL,
    discipline_note TEXT NOT NULL,
    progress_note TEXT NOT NULL,
    performance_score INTEGER NULL CHECK (performance_score BETWEEN 0 AND 100),
    is_final_evaluation INTEGER NOT NULL DEFAULT 0,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS academic_supervisions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    placement_id INTEGER NOT NULL REFERENCES kpi_placements(id) ON DELETE CASCADE,
    lecturer_id INTEGER NOT NULL REFERENCES lecturers(id),
    supervision_date DATE NOT NULL,
    type VARCHAR(30) NOT NULL CHECK (type IN ('tatap_muka', 'daring', 'kunjungan_lokasi')),
    topic VARCHAR(200) NOT NULL,
    result TEXT NOT NULL,
    recommendation TEXT NULL,
    follow_up TEXT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS kpi_reports (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    placement_id INTEGER NOT NULL UNIQUE REFERENCES kpi_placements(id) ON DELETE CASCADE,
    title VARCHAR(200) NOT NULL,
    file_path VARCHAR(255) NOT NULL,
    submitted_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    admin_check_status VARCHAR(30) NOT NULL DEFAULT 'pending'
        CHECK (admin_check_status IN ('pending', 'incomplete', 'complete')),
    missing_items_note TEXT NULL
);

CREATE TABLE IF NOT EXISTS notification_logs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    channel VARCHAR(20) NOT NULL DEFAULT 'whatsapp',
    event_type VARCHAR(50) NOT NULL,
    idempotency_key VARCHAR(120) NOT NULL UNIQUE,
    payload TEXT NOT NULL,
    delivery_status VARCHAR(30) NOT NULL DEFAULT 'queued',
    sent_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS auth_rate_limits (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    throttle_key VARCHAR(128) NOT NULL,
    attempted_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_auth_rate_key_time ON auth_rate_limits (throttle_key, attempted_at);

CREATE TABLE IF NOT EXISTS security_audit_logs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NULL REFERENCES users(id) ON DELETE SET NULL,
    event_code VARCHAR(60) NOT NULL,
    ip_address VARCHAR(64) NOT NULL,
    user_agent VARCHAR(255) NULL,
    context_note VARCHAR(255) NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);
