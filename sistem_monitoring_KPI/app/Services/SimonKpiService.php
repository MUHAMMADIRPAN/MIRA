<?php
declare(strict_types=1);

namespace App\Services;

use PDO;
use RuntimeException;

final class SimonKpiService
{
    private WhatsAppService $wa;

    public function __construct(private PDO $pdo)
    {
        $this->wa = new WhatsAppService($pdo);
    }

    /**
     * Build complete role-aware workspace payload for the SPA/PWA UI.
     */
    public function getWorkspaceData(array $user): array
    {
        $role = $user['role'];

        $periods = $this->pdo->query('SELECT * FROM kpi_periods ORDER BY id DESC')->fetchAll();
        $institutions = $this->pdo->query('SELECT * FROM institutions ORDER BY name ASC')->fetchAll();
        $lecturers = $this->pdo->query(
            'SELECT l.id, l.nidn, l.study_program_id, u.full_name, u.email
             FROM lecturers l JOIN users u ON u.id = l.user_id ORDER BY u.full_name ASC'
        )->fetchAll();
        $industrySupervisors = $this->pdo->query(
            'SELECT isup.id, isup.institution_id, isup.position, u.full_name, ins.name AS institution_name
             FROM industry_supervisors isup
             JOIN users u ON u.id = isup.user_id
             JOIN institutions ins ON ins.id = isup.institution_id
             ORDER BY u.full_name ASC'
        )->fetchAll();

        // Scope placements strictly by role
        $placements = $this->getScopedPlacements($user);
        $placementIds = array_map(static fn(array $p): int => (int) $p['id'], $placements);

        $journals = [];
        $attendances = [];
        $monitorings = [];
        $supervisions = [];
        $reports = [];

        if (!empty($placementIds)) {
            $in = implode(',', array_fill(0, count($placementIds), '?'));

            $st = $this->pdo->prepare(
                "SELECT j.*, p.academic_supervisor_id, p.student_id, u.full_name AS student_name, s.nim
                 FROM daily_journals j
                 JOIN kpi_placements p ON p.id = j.placement_id
                 JOIN students s ON s.id = p.student_id
                 JOIN users u ON u.id = s.user_id
                 WHERE j.placement_id IN ({$in})
                 ORDER BY j.journal_date DESC, j.id DESC"
            );
            $st->execute($placementIds);
            $journals = $st->fetchAll();

            $st = $this->pdo->prepare(
                "SELECT a.*, u.full_name AS student_name, s.nim
                 FROM attendances a
                 JOIN kpi_placements p ON p.id = a.placement_id
                 JOIN students s ON s.id = p.student_id
                 JOIN users u ON u.id = s.user_id
                 WHERE a.placement_id IN ({$in})
                 ORDER BY a.attendance_date DESC"
            );
            $st->execute($placementIds);
            $attendances = $st->fetchAll();

            $st = $this->pdo->prepare(
                "SELECT m.*, u.full_name AS student_name, s.nim, iu.full_name AS supervisor_name
                 FROM industry_monitorings m
                 JOIN kpi_placements p ON p.id = m.placement_id
                 JOIN students s ON s.id = p.student_id
                 JOIN users u ON u.id = s.user_id
                 JOIN industry_supervisors isup ON isup.id = m.industry_supervisor_id
                 JOIN users iu ON iu.id = isup.user_id
                 WHERE m.placement_id IN ({$in})
                 ORDER BY m.monitored_at DESC, m.id DESC"
            );
            $st->execute($placementIds);
            $monitorings = $st->fetchAll();

            $st = $this->pdo->prepare(
                "SELECT sup.*, u.full_name AS student_name, s.nim, lu.full_name AS lecturer_name
                 FROM academic_supervisions sup
                 JOIN kpi_placements p ON p.id = sup.placement_id
                 JOIN students s ON s.id = p.student_id
                 JOIN users u ON u.id = s.user_id
                 JOIN lecturers l ON l.id = sup.lecturer_id
                 JOIN users lu ON lu.id = l.user_id
                 WHERE sup.placement_id IN ({$in})
                 ORDER BY sup.supervision_date DESC, sup.id DESC"
            );
            $st->execute($placementIds);
            $supervisions = $st->fetchAll();

            $st = $this->pdo->prepare(
                "SELECT r.*, u.full_name AS student_name, s.nim
                 FROM kpi_reports r
                 JOIN kpi_placements p ON p.id = r.placement_id
                 JOIN students s ON s.id = p.student_id
                 JOIN users u ON u.id = s.user_id
                 WHERE r.placement_id IN ({$in})"
            );
            $st->execute($placementIds);
            $reports = $st->fetchAll();
        }

        // Compute 5-component completion checklist per placement (separating Mahasiswa vs Pembimbing responsibilities)
        foreach ($placements as &$pl) {
            $pid = (int) $pl['id'];
            $jCount = count(array_filter($journals, static fn($j) => (int) $j['placement_id'] === $pid && $j['status'] === 'verified'));
            $aCount = count(array_filter($attendances, static fn($a) => (int) $a['placement_id'] === $pid));
            $bCount = count(array_filter($supervisions, static fn($b) => (int) $b['placement_id'] === $pid));
            $eCount = count(array_filter($monitorings, static fn($m) => (int) $m['placement_id'] === $pid && (int) $m['is_final_evaluation'] === 1));
            $hasReport = count(array_filter($reports, static fn($r) => (int) $r['placement_id'] === $pid)) > 0;

            $pl['checklist'] = [
                'mahasiswa' => [
                    'laporan'   => $hasReport,
                    'jurnal'    => $jCount > 0,
                    'kehadiran' => $aCount > 0,
                ],
                'pembimbing' => [
                    'bimbingan_dosen'   => $bCount > 0,
                    'evaluasi_instansi' => $eCount > 0,
                ],
                'verified_journals' => $jCount,
                'attendance_days'   => $aCount,
                'supervisions'      => $bCount,
                'final_evaluations' => $eCount,
                'ready_to_complete' => $hasReport && $jCount > 0 && $aCount > 0 && $bCount > 0 && $eCount > 0,
            ];
        }
        unset($pl);

        // Pending student registrations (Admin only)
        $registrations = [];
        if ($role === 'admin') {
            $registrations = $this->pdo->query(
                'SELECT s.id AS student_id, s.nim, s.registration_status, s.verification_note,
                        u.id AS user_id, u.full_name, u.email, u.whatsapp_number, u.is_active, sp.name AS study_program
                 FROM students s
                 JOIN users u ON u.id = s.user_id
                 JOIN study_programs sp ON sp.id = s.study_program_id
                 ORDER BY s.id DESC'
            )->fetchAll();
        }

        // Recent WhatsApp notification logs
        if ($role === 'admin') {
            $notifications = $this->pdo->query(
                'SELECT n.*, u.full_name AS recipient_name, u.whatsapp_number
                 FROM notification_logs n JOIN users u ON u.id = n.user_id
                 ORDER BY n.id DESC LIMIT 20'
            )->fetchAll();
        } else {
            $st = $this->pdo->prepare(
                'SELECT n.*, u.full_name AS recipient_name, u.whatsapp_number
                 FROM notification_logs n JOIN users u ON u.id = n.user_id
                 WHERE n.user_id = :uid ORDER BY n.id DESC LIMIT 15'
            );
            $st->execute([':uid' => $user['id']]);
            $notifications = $st->fetchAll();
        }

        return [
            'user'                 => $user,
            'periods'              => $periods,
            'institutions'         => $institutions,
            'lecturers'            => $lecturers,
            'industry_supervisors' => $industrySupervisors,
            'registrations'        => $registrations,
            'placements'           => $placements,
            'journals'             => $journals,
            'attendances'          => $attendances,
            'monitorings'          => $monitorings,
            'supervisions'         => $supervisions,
            'reports'              => $reports,
            'notifications'        => $notifications,
        ];
    }

    private function getScopedPlacements(array $user): array
    {
        $sql = 'SELECT p.*, s.nim, s.study_program_id, su.full_name AS student_name, su.whatsapp_number AS student_wa,
                       per.name AS period_name, per.start_date, per.end_date,
                       COALESCE(p.extended_until, per.end_date) AS effective_end_date,
                       ai.name AS assigned_institution_name, pi.name AS proposed_institution_ref_name,
                       lu.full_name AS academic_supervisor_name, iu.full_name AS industry_supervisor_name
                FROM kpi_placements p
                JOIN students s ON s.id = p.student_id
                JOIN users su ON su.id = s.user_id
                JOIN kpi_periods per ON per.id = p.period_id
                LEFT JOIN institutions ai ON ai.id = p.assigned_institution_id
                LEFT JOIN institutions pi ON pi.id = p.proposed_institution_id
                LEFT JOIN lecturers l ON l.id = p.academic_supervisor_id
                LEFT JOIN users lu ON lu.id = l.user_id
                LEFT JOIN industry_supervisors isup ON isup.id = p.industry_supervisor_id
                LEFT JOIN users iu ON iu.id = isup.user_id';

        $params = [];
        if ($user['role'] === 'student') {
            $sql .= ' WHERE p.student_id = :sid';
            $params[':sid'] = (int) ($user['profile']['student_id'] ?? 0);
        } elseif ($user['role'] === 'lecturer') {
            // DPA can VIEW all students in their study program; write/verify checked strictly by academic_supervisor_id
            $sql .= ' WHERE s.study_program_id = :spid';
            $params[':spid'] = (int) ($user['profile']['study_program_id'] ?? 0);
        } elseif ($user['role'] === 'industry_supervisor') {
            $sql .= ' WHERE p.industry_supervisor_id = :isid';
            $params[':isid'] = (int) ($user['profile']['industry_supervisor_id'] ?? 0);
        }

        $sql .= ' ORDER BY p.id DESC';
        $st = $this->pdo->prepare($sql);
        $st->execute($params);
        $rows = $st->fetchAll();

        $myLecturerId = (int) ($user['profile']['lecturer_id'] ?? 0);
        foreach ($rows as &$r) {
            $r['is_my_advisee'] = ($user['role'] === 'lecturer' && (int) $r['academic_supervisor_id'] === $myLecturerId);
        }
        unset($r);
        return $rows;
    }

    // FC-2: Admin verifies student registration
    public function verifyRegistration(int $studentId, string $decision, string $note): array
    {
        if (!in_array($decision, ['approved', 'returned', 'rejected'], true)) {
            throw new RuntimeException('Keputusan verifikasi tidak valid.');
        }
        $st = $this->pdo->prepare('SELECT user_id FROM students WHERE id = :id');
        $st->execute([':id' => $studentId]);
        $row = $st->fetch();
        if (!$row) {
            throw new RuntimeException('Data mahasiswa tidak ditemukan.');
        }

        $this->pdo->prepare('UPDATE students SET registration_status = :st, verification_note = :note WHERE id = :id')
            ->execute([':st' => $decision, ':note' => trim($note), ':id' => $studentId]);

        $active = $decision === 'approved' ? 1 : 0;
        $this->pdo->prepare('UPDATE users SET is_active = :act WHERE id = :uid')
            ->execute([':act' => $active, ':uid' => $row['user_id']]);

        return ['student_id' => $studentId, 'status' => $decision, 'is_active' => $active];
    }

    // FC-3: Admin assigns institution + DPA + Pembimbing Instansi
    public function assignPlacement(int $placementId, int $institutionId, int $lecturerId, int $industrySupervisorId, string $status): array
    {
        if (!in_array($status, ['active', 'reassigned'], true)) {
            $status = 'active';
        }
        $st = $this->pdo->prepare(
            'UPDATE kpi_placements
             SET assigned_institution_id = :ins, academic_supervisor_id = :dpa,
                 industry_supervisor_id = :ind, status = :st
             WHERE id = :id'
        );
        $st->execute([
            ':ins' => $institutionId,
            ':dpa' => $lecturerId,
            ':ind' => $industrySupervisorId,
            ':st'  => $status,
            ':id'  => $placementId,
        ]);
        return ['placement_id' => $placementId, 'status' => $status];
    }

    // FC-4: Student saves draft or submits daily journal
    public function saveJournal(array $user, int $placementId, string $date, string $summary, string $action): array
    {
        $studentId = (int) ($user['profile']['student_id'] ?? 0);
        $chk = $this->pdo->prepare('SELECT id FROM kpi_placements WHERE id = :pid AND student_id = :sid');
        $chk->execute([':pid' => $placementId, ':sid' => $studentId]);
        if (!$chk->fetch()) {
            throw new RuntimeException('Penempatan tidak ditemukan atau bukan milik Anda.');
        }

        $summary = trim($summary);
        if ($summary === '') {
            throw new RuntimeException('Ringkasan aktivitas harian wajib diisi.');
        }

        $newStatus = $action === 'submit' ? 'submitted' : 'draft';

        // Check existing journal on that date
        $ex = $this->pdo->prepare('SELECT id, status FROM daily_journals WHERE placement_id = :pid AND journal_date = :dt');
        $ex->execute([':pid' => $placementId, ':dt' => $date]);
        $existing = $ex->fetch();

        if ($existing) {
            if ($existing['status'] === 'verified') {
                throw new RuntimeException('Jurnal pada tanggal ini sudah terverifikasi dan terkunci.');
            }
            $upd = $this->pdo->prepare(
                'UPDATE daily_journals
                 SET activity_summary = :sum, status = :st, submitted_at = CASE WHEN :st2 = \'submitted\' THEN CURRENT_TIMESTAMP ELSE submitted_at END,
                     updated_at = CURRENT_TIMESTAMP
                 WHERE id = :id'
            );
            $upd->execute([':sum' => $summary, ':st' => $newStatus, ':st2' => $newStatus, ':id' => $existing['id']]);
            return ['id' => (int) $existing['id'], 'status' => $newStatus];
        }

        $ins = $this->pdo->prepare(
            'INSERT INTO daily_journals (placement_id, journal_date, activity_summary, status, submitted_at)
             VALUES (:pid, :dt, :sum, :st, CASE WHEN :st2 = \'submitted\' THEN CURRENT_TIMESTAMP ELSE NULL END)'
        );
        $ins->execute([
            ':pid' => $placementId,
            ':dt'  => $date,
            ':sum' => $summary,
            ':st'  => $newStatus,
            ':st2' => $newStatus,
        ]);
        return ['id' => (int) $this->pdo->lastInsertId(), 'status' => $newStatus];
    }

    // FC-4: DPA verifies or requests revision (STRICT academic_supervisor_id check!)
    public function reviewJournal(array $user, int $journalId, string $decision, string $revisionNote): array
    {
        if ($user['role'] !== 'lecturer') {
            throw new RuntimeException('Hanya Dosen Pembimbing Akademik yang berwenang memverifikasi jurnal.');
        }
        $lecturerId = (int) ($user['profile']['lecturer_id'] ?? 0);

        $st = $this->pdo->prepare(
            'SELECT j.*, p.academic_supervisor_id, s.user_id AS student_user_id, u.full_name AS student_name
             FROM daily_journals j
             JOIN kpi_placements p ON p.id = j.placement_id
             JOIN students s ON s.id = p.student_id
             JOIN users u ON u.id = s.user_id
             WHERE j.id = :jid LIMIT 1'
        );
        $st->execute([':jid' => $journalId]);
        $journal = $st->fetch();
        if (!$journal) {
            throw new RuntimeException('Jurnal tidak ditemukan.');
        }

        // Strict RBAC guard: ONLY assigned academic_supervisor_id can verify/revise
        if ((int) $journal['academic_supervisor_id'] !== $lecturerId) {
            http_response_code(403);
            throw new RuntimeException('Akses ditolak: Anda hanya boleh memverifikasi jurnal mahasiswa bimbingan Anda (academic_supervisor_id).');
        }

        if ($decision === 'revision_required') {
            $revisionNote = trim($revisionNote);
            if ($revisionNote === '') {
                throw new RuntimeException('Catatan revisi wajib diisi saat mengembalikan jurnal.');
            }
            $this->pdo->prepare(
                'UPDATE daily_journals SET status = \'revision_required\', revision_note = :note, updated_at = CURRENT_TIMESTAMP WHERE id = :id'
            )->execute([':note' => $revisionNote, ':id' => $journalId]);

            // Send WhatsApp notification automatically
            $waResult = $this->wa->send(
                (int) $journal['student_user_id'],
                'journal_revision',
                'rev_' . $journalId . '_' . date('YmdHis'),
                "Halo {$journal['student_name']}, jurnal KPI tanggal {$journal['journal_date']} memerlukan revisi dari Dosen PA. Catatan: {$revisionNote}"
            );

            return ['journal_id' => $journalId, 'status' => 'revision_required', 'whatsapp' => $waResult];
        }

        if ($decision === 'verified') {
            $this->pdo->prepare(
                'UPDATE daily_journals SET status = \'verified\', verified_at = CURRENT_TIMESTAMP, verified_by_lecturer_id = :lid, updated_at = CURRENT_TIMESTAMP WHERE id = :id'
            )->execute([':lid' => $lecturerId, ':id' => $journalId]);
            return ['journal_id' => $journalId, 'status' => 'verified'];
        }

        throw new RuntimeException('Keputusan verifikasi jurnal tidak valid.');
    }

    // FC-5: Student records daily attendance
    public function recordAttendance(array $user, int $placementId, string $date, string $status, string $notes, ?float $lat, ?float $lng): array
    {
        $studentId = (int) ($user['profile']['student_id'] ?? 0);
        $chk = $this->pdo->prepare('SELECT id FROM kpi_placements WHERE id = :pid AND student_id = :sid');
        $chk->execute([':pid' => $placementId, ':sid' => $studentId]);
        if (!$chk->fetch()) {
            throw new RuntimeException('Penempatan tidak valid.');
        }

        $ex = $this->pdo->prepare('SELECT id FROM attendances WHERE placement_id = :pid AND attendance_date = :dt');
        $ex->execute([':pid' => $placementId, ':dt' => $date]);
        if ($ex->fetch()) {
            throw new RuntimeException('Kehadiran untuk tanggal ini sudah tercatat.');
        }

        $ins = $this->pdo->prepare(
            'INSERT INTO attendances (placement_id, attendance_date, status, notes, latitude, longitude)
             VALUES (:pid, :dt, :st, :notes, :lat, :lng)'
        );
        $ins->execute([
            ':pid'   => $placementId,
            ':dt'    => $date,
            ':st'    => in_array($status, ['hadir', 'izin', 'sakit', 'alpa'], true) ? $status : 'hadir',
            ':notes' => trim($notes),
            ':lat'   => $lat,
            ':lng'   => $lng,
        ]);

        return ['id' => (int) $this->pdo->lastInsertId(), 'date' => $date];
    }

    // FC-5: Industry supervisor records monitoring & performance evaluation
    public function saveIndustryMonitoring(array $user, int $placementId, string $discipline, string $progress, ?int $score, bool $isFinal): array
    {
        $indId = (int) ($user['profile']['industry_supervisor_id'] ?? 0);
        $chk = $this->pdo->prepare('SELECT id FROM kpi_placements WHERE id = :pid AND industry_supervisor_id = :isid');
        $chk->execute([':pid' => $placementId, ':isid' => $indId]);
        if (!$chk->fetch()) {
            http_response_code(403);
            throw new RuntimeException('Anda tidak ditugaskan sebagai Pembimbing Instansi untuk mahasiswa ini.');
        }

        $ins = $this->pdo->prepare(
            'INSERT INTO industry_monitorings (placement_id, industry_supervisor_id, monitored_at, discipline_note, progress_note, performance_score, is_final_evaluation)
             VALUES (:pid, :isid, CURRENT_DATE, :disc, :prog, :score, :fin)'
        );
        $ins->execute([
            ':pid'   => $placementId,
            ':isid'  => $indId,
            ':disc'  => trim($discipline),
            ':prog'  => trim($progress),
            ':score' => $score,
            ':fin'   => $isFinal ? 1 : 0,
        ]);
        return ['id' => (int) $this->pdo->lastInsertId()];
    }

    // FC-5: DPA records academic supervision (STRICT academic_supervisor_id check!)
    public function saveSupervision(array $user, int $placementId, string $date, string $type, string $topic, string $result, string $rec, string $followUp): array
    {
        $lecturerId = (int) ($user['profile']['lecturer_id'] ?? 0);
        $chk = $this->pdo->prepare('SELECT id FROM kpi_placements WHERE id = :pid AND academic_supervisor_id = :lid');
        $chk->execute([':pid' => $placementId, ':lid' => $lecturerId]);
        if (!$chk->fetch()) {
            http_response_code(403);
            throw new RuntimeException('Akses ditolak: bimbingan hanya dapat dicatat untuk mahasiswa bimbingan Anda.');
        }

        $ins = $this->pdo->prepare(
            'INSERT INTO academic_supervisions (placement_id, lecturer_id, supervision_date, type, topic, result, recommendation, follow_up)
             VALUES (:pid, :lid, :dt, :tp, :top, :res, :rec, :fu)'
        );
        $ins->execute([
            ':pid' => $placementId,
            ':lid' => $lecturerId,
            ':dt'  => $date,
            ':tp'  => in_array($type, ['tatap_muka', 'daring', 'kunjungan_lokasi'], true) ? $type : 'daring',
            ':top' => trim($topic),
            ':res' => trim($result),
            ':rec' => trim($rec),
            ':fu'  => trim($followUp),
        ]);
        return ['id' => (int) $this->pdo->lastInsertId()];
    }

    // FC-5: Admin finalizes KPI completion
    public function completePlacement(int $placementId): array
    {
        $this->pdo->prepare(
            'UPDATE kpi_placements SET status = \'completed\', completed_at = CURRENT_TIMESTAMP WHERE id = :id'
        )->execute([':id' => $placementId]);

        $this->pdo->prepare(
            'UPDATE kpi_reports SET admin_check_status = \'complete\' WHERE placement_id = :id'
        )->execute([':id' => $placementId]);

        return ['placement_id' => $placementId, 'status' => 'completed'];
    }
}
