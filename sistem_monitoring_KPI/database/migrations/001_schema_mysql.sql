-- SIMON KPI Schema Migration (MySQL 8.0+)
-- Portable design: VARCHAR + CHECK constraints (no MySQL-only ENUM), standard TIMESTAMP, strict Foreign Keys.

CREATE TABLE IF NOT EXISTS study_programs (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    code VARCHAR(20) NOT NULL UNIQUE,
    name VARCHAR(120) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    role VARCHAR(30) NOT NULL CHECK (role IN ('admin', 'lecturer', 'industry_supervisor', 'student')),
    full_name VARCHAR(120) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    whatsapp_number VARCHAR(30) NULL,
    wa_opt_in TINYINT(1) NOT NULL DEFAULT 1,
    password_hash VARCHAR(255) NOT NULL,
    is_active TINYINT(1) NOT NULL DEFAULT 0,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS students (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL UNIQUE,
    nim VARCHAR(30) NOT NULL UNIQUE,
    study_program_id BIGINT NOT NULL,
    registration_status VARCHAR(30) NOT NULL DEFAULT 'pending_verification'
        CHECK (registration_status IN ('pending_verification', 'returned', 'rejected', 'approved')),
    verification_note TEXT NULL,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (study_program_id) REFERENCES study_programs(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS lecturers (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL UNIQUE,
    nidn VARCHAR(30) NOT NULL UNIQUE,
    study_program_id BIGINT NOT NULL,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (study_program_id) REFERENCES study_programs(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS institutions (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    address TEXT NULL,
    city VARCHAR(80) NULL,
    contact_phone VARCHAR(30) NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS industry_supervisors (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL UNIQUE,
    institution_id BIGINT NOT NULL,
    position VARCHAR(100) NULL,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (institution_id) REFERENCES institutions(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS kpi_periods (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    journal_deadline_time VARCHAR(8) NOT NULL DEFAULT '17:00:00',
    is_active TINYINT(1) NOT NULL DEFAULT 1
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS kpi_placements (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    student_id BIGINT NOT NULL,
    period_id BIGINT NOT NULL,
    proposed_institution_id BIGINT NULL,
    proposed_institution_name VARCHAR(150) NULL,
    assigned_institution_id BIGINT NULL,
    academic_supervisor_id BIGINT NULL,
    industry_supervisor_id BIGINT NULL,
    status VARCHAR(30) NOT NULL DEFAULT 'proposed'
        CHECK (status IN ('proposed', 'reassigned', 'active', 'completed', 'cancelled')),
    extended_until DATE NULL,
    completed_at TIMESTAMP NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    UNIQUE KEY uq_student_period (student_id, period_id),
    FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE,
    FOREIGN KEY (period_id) REFERENCES kpi_periods(id),
    FOREIGN KEY (proposed_institution_id) REFERENCES institutions(id),
    FOREIGN KEY (assigned_institution_id) REFERENCES institutions(id),
    FOREIGN KEY (academic_supervisor_id) REFERENCES lecturers(id),
    FOREIGN KEY (industry_supervisor_id) REFERENCES industry_supervisors(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS daily_journals (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    placement_id BIGINT NOT NULL,
    journal_date DATE NOT NULL,
    activity_summary TEXT NOT NULL,
    status VARCHAR(30) NOT NULL DEFAULT 'draft'
        CHECK (status IN ('draft', 'submitted', 'revision_required', 'verified')),
    revision_note TEXT NULL,
    submitted_at TIMESTAMP NULL,
    verified_at TIMESTAMP NULL,
    verified_by_lecturer_id BIGINT NULL,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    UNIQUE KEY uq_placement_date (placement_id, journal_date),
    FOREIGN KEY (placement_id) REFERENCES kpi_placements(id) ON DELETE CASCADE,
    FOREIGN KEY (verified_by_lecturer_id) REFERENCES lecturers(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS attendances (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    placement_id BIGINT NOT NULL,
    attendance_date DATE NOT NULL,
    check_in_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    status VARCHAR(20) NOT NULL DEFAULT 'hadir'
        CHECK (status IN ('hadir', 'izin', 'sakit', 'alpa')),
    notes TEXT NULL,
    latitude DECIMAL(10,7) NULL,
    longitude DECIMAL(10,7) NULL,
    validated_by_industry_id BIGINT NULL,
    UNIQUE KEY uq_attendance_date (placement_id, attendance_date),
    FOREIGN KEY (placement_id) REFERENCES kpi_placements(id) ON DELETE CASCADE,
    FOREIGN KEY (validated_by_industry_id) REFERENCES industry_supervisors(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS industry_monitorings (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    placement_id BIGINT NOT NULL,
    industry_supervisor_id BIGINT NOT NULL,
    monitored_at DATE NOT NULL,
    discipline_note TEXT NOT NULL,
    progress_note TEXT NOT NULL,
    performance_score INT NULL CHECK (performance_score BETWEEN 0 AND 100),
    is_final_evaluation TINYINT(1) NOT NULL DEFAULT 0,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (placement_id) REFERENCES kpi_placements(id) ON DELETE CASCADE,
    FOREIGN KEY (industry_supervisor_id) REFERENCES industry_supervisors(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS academic_supervisions (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    placement_id BIGINT NOT NULL,
    lecturer_id BIGINT NOT NULL,
    supervision_date DATE NOT NULL,
    type VARCHAR(30) NOT NULL CHECK (type IN ('tatap_muka', 'daring', 'kunjungan_lokasi')),
    topic VARCHAR(200) NOT NULL,
    result TEXT NOT NULL,
    recommendation TEXT NULL,
    follow_up TEXT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (placement_id) REFERENCES kpi_placements(id) ON DELETE CASCADE,
    FOREIGN KEY (lecturer_id) REFERENCES lecturers(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS kpi_reports (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    placement_id BIGINT NOT NULL UNIQUE,
    title VARCHAR(200) NOT NULL,
    file_path VARCHAR(255) NOT NULL,
    submitted_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    admin_check_status VARCHAR(30) NOT NULL DEFAULT 'pending'
        CHECK (admin_check_status IN ('pending', 'incomplete', 'complete')),
    missing_items_note TEXT NULL,
    FOREIGN KEY (placement_id) REFERENCES kpi_placements(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS notification_logs (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL,
    channel VARCHAR(20) NOT NULL DEFAULT 'whatsapp',
    event_type VARCHAR(50) NOT NULL,
    idempotency_key VARCHAR(120) NOT NULL UNIQUE,
    payload TEXT NOT NULL,
    delivery_status VARCHAR(30) NOT NULL DEFAULT 'queued',
    sent_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS auth_rate_limits (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    throttle_key VARCHAR(128) NOT NULL,
    attempted_at BIGINT NOT NULL,
    INDEX idx_auth_rate_key_time (throttle_key, attempted_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS security_audit_logs (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NULL,
    event_code VARCHAR(60) NOT NULL,
    ip_address VARCHAR(64) NOT NULL,
    user_agent VARCHAR(255) NULL,
    context_note VARCHAR(255) NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
