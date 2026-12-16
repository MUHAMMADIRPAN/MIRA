<?php
declare(strict_types=1);

namespace Database\Seeds;

use PDO;

final class Seeder
{
    public static function run(PDO $pdo): void
    {
        $exists = (int) $pdo->query('SELECT COUNT(*) FROM study_programs')->fetchColumn();
        if ($exists > 0) {
            return;
        }

        $config = require dirname(__DIR__, 2) . '/config/app.php';
        $seedPassword = (string) ($_ENV['SEED_DEFAULT_PASSWORD'] ?? getenv('SEED_DEFAULT_PASSWORD') ?: '');
        if ($seedPassword === '') {
            // Local demo fallback only; production deployments must define SEED_DEFAULT_PASSWORD or skip seeding
            $seedPassword = ($config['app_env'] ?? 'production') === 'production'
                ? bin2hex(random_bytes(12))
                : 'simon123';
        }
        $pass = password_hash($seedPassword, PASSWORD_DEFAULT);

        // 1. Study Program
        $pdo->exec("INSERT INTO study_programs (code, name) VALUES ('SI', 'Sistem Informasi — Fakultas Teknik UNSULBAR')");

        // 2. Users (Admin, 2 Lecturers, 1 Industry Supervisor, 3 Students)
        $users = [
            ['admin', 'Admin Prodi SI', 'admin@simon.unsulbar.ac.id', '6281200000001', 1],
            ['lecturer', 'Dr. Andi Rahmat, S.Kom., M.T.', 'andi.rahmat@unsulbar.ac.id', '6281200000002', 1],
            ['lecturer', 'Nurlina Sari, S.Kom., M.Kom.', 'nurlina@unsulbar.ac.id', '6281200000003', 1],
            ['industry_supervisor', 'Budi Santoso, S.T. (Lead Engineer)', 'budi@diskominfo.sulbar.go.id', '6281200000004', 1],
            ['student', 'Muhammad Irpan', 'irpan@student.unsulbar.ac.id', '6281234567890', 1],
            ['student', 'Aulia Putri Ramadhani', 'aulia@student.unsulbar.ac.id', '6281234567891', 1],
            ['student', 'Fajar Pratama (Menunggu Verifikasi)', 'fajar@student.unsulbar.ac.id', '6281234567892', 0],
        ];

        $uStmt = $pdo->prepare(
            'INSERT INTO users (role, full_name, email, whatsapp_number, wa_opt_in, password_hash, is_active)
             VALUES (:r, :n, :e, :wa, 1, :p, :act)'
        );
        foreach ($users as $u) {
            $uStmt->execute([':r' => $u[0], ':n' => $u[1], ':e' => $u[2], ':wa' => $u[3], ':p' => $pass, ':act' => $u[4]]);
        }

        // 3. Profiles
        $pdo->exec("INSERT INTO lecturers (user_id, nidn, study_program_id) VALUES (2, '0910058801', 1), (3, '0922089102', 1)");
        $pdo->exec("INSERT INTO institutions (name, address, city, contact_phone) VALUES
            ('Dinas Kominfo Prov. Sulawesi Barat', 'Jl. Abd. Malik Pattana Endeng', 'Mamuju', '0426-21100'),
            ('PT Telkom Indonesia Witel Sulbar', 'Jl. Ahmad Yani No. 14', 'Majene', '0422-21500')");
        $pdo->exec("INSERT INTO industry_supervisors (user_id, institution_id, position) VALUES (4, 1, 'Kepala Seksi Pengembangan Aplikasi')");
        $pdo->exec("INSERT INTO students (user_id, nim, study_program_id, registration_status, verification_note) VALUES
            (5, 'D0424303', 1, 'approved', 'Data lengkap dan disetujui'),
            (6, 'D0424318', 1, 'approved', 'Data lengkap dan disetujui'),
            (7, 'D0424355', 1, 'pending_verification', NULL)");

        // 4. Active KPI Period
        $pdo->exec("INSERT INTO kpi_periods (name, start_date, end_date, journal_deadline_time, is_active)
                    VALUES ('KPI Semester Ganjil 2026/2027', '2026-11-01', '2026-12-31', '17:00:00', 1)");

        // 5. Placements (Irpan supervised by Dr. Andi Rahmat [id=1], Aulia supervised by Nurlina Sari [id=2])
        $pdo->exec("INSERT INTO kpi_placements (student_id, period_id, proposed_institution_id, assigned_institution_id, academic_supervisor_id, industry_supervisor_id, status)
                    VALUES
                    (1, 1, 1, 1, 1, 1, 'active'),
                    (2, 1, 2, 1, 2, 1, 'active')");

        // 6. Daily Journals (diverse states: verified, submitted, revision_required, draft)
        $pdo->exec("INSERT INTO daily_journals (placement_id, journal_date, activity_summary, status, revision_note, submitted_at, verified_at, verified_by_lecturer_id) VALUES
            (1, '2026-12-10', 'Menganalisis kebutuhan sistem pelaporan internal Diskominfo dan memetakan ERD layanan publik.', 'verified', NULL, '2026-12-10 16:30:00', '2026-12-11 09:00:00', 1),
            (1, '2026-12-11', 'Mengimplementasikan modul autentikasi dan dashboard rekap data berbasis PHP PDO.', 'revision_required', 'Tambahkan rincian pengujian validasi input dan bukti tangkapan layar arsitektur modul.', '2026-12-11 16:45:00', NULL, NULL),
            (1, '2026-12-14', 'Menyusun service worker PWA dan pengujian sinkronisasi offline untuk modul monitoring lapangan.', 'submitted', NULL, '2026-12-14 14:20:00', NULL, NULL),
            (2, '2026-12-13', 'Dokumentasi API layanan data kependudukan dan pengujian endpoint JSON.', 'submitted', NULL, '2026-12-13 16:10:00', NULL, NULL)");

        // 7. Attendances
        $pdo->exec("INSERT INTO attendances (placement_id, attendance_date, status, notes, latitude, longitude, validated_by_industry_id) VALUES
            (1, '2026-12-10', 'hadir', 'Tepat waktu di ruang pengembangan aplikasi', -2.6770, 118.8860, 1),
            (1, '2026-12-11', 'hadir', 'Koordinasi sprint mingguan dengan tim Diskominfo', -2.6770, 118.8860, 1),
            (1, '2026-12-14', 'hadir', 'Presentasi progres prototipe PWA', -2.6770, 118.8860, NULL)");

        // 8. Industry Monitoring
        $pdo->exec("INSERT INTO industry_monitorings (placement_id, industry_supervisor_id, monitored_at, discipline_note, progress_note, performance_score, is_final_evaluation) VALUES
            (1, 1, '2026-12-12', 'Disiplin tinggi, selalu hadir sebelum pukul 08.00 WITA.', 'Progres pembangunan modul sesuai target pekan ke-6.', 92, 0)");

        // 9. Academic Supervision
        $pdo->exec("INSERT INTO academic_supervisions (placement_id, lecturer_id, supervision_date, type, topic, result, recommendation, follow_up) VALUES
            (1, 1, '2026-12-12', 'daring', 'Review Bab III & Arsitektur Sistem Monitoring', 'Alur proses bisnis dan struktur basis data telah sesuai rancangan.', 'Lengkapi pengujian edge case RBAC dan sinkronisasi offline.', 'Demo modul terintegrasi pada bimbingan berikutnya.')");

        // 10. WhatsApp Notification Log
        $pdo->exec("INSERT INTO notification_logs (user_id, channel, event_type, idempotency_key, payload, delivery_status) VALUES
            (5, 'whatsapp', 'journal_revision', 'seed_rev_2', 'Yth. Muhammad Irpan, jurnal KPI tanggal 2026-12-11 memerlukan perbaikan dari Dosen Pembimbing Akademik. Catatan: Tambahkan rincian pengujian validasi input.', 'logged_mock')");
    }
}
