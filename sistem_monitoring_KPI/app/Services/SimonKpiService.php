<?php
declare(strict_types=1);

namespace App\Services;

use App\Core\AppException;
use App\Core\Security;
use PDO;

final class SimonKpiService
{
    private WhatsAppService $wa;

    public function __construct(private PDO $pdo)
    {
        $this->wa = new WhatsAppService($pdo);
    }

    /**
     * Build role-scoped workspace payload with data minimization.
     */
    public function getWorkspaceData(array $user): array
    {
        $role = (string) $user['role'];

        $periods = $this->pdo->query(
            'SELECT id, name, start_date, end_date, journal_deadline_time, is_active
             FROM kpi_periods ORDER BY id DESC'
        )->fetchAll();

        $institutions = $this->pdo->query(
            'SELECT id, name, address, city, contact_phone
             FROM institutions ORDER BY name ASC'
        )->fetchAll();

        $lecturers = [];
        $industrySupervisors = [];
        if ($role === 'admin') {
            $lecturers = $this->pdo->query(
                'SELECT l.id, l.nidn, l.study_program_id, u.full_name
                 FROM lecturers l JOIN users u ON u.id = l.user_id ORDER BY u.full_name ASC'
            )->fetchAll();

            $industrySupervisors = $this->pdo->query(
                'SELECT isup.id, isup.institution_id, isup.position, u.full_name, ins.name AS institution_name
                 FROM industry_supervisors isup
                 JOIN users u ON u.id = isup.user_id
                 JOIN institutions ins ON ins.id = isup.institution_id
                 ORDER BY u.full_name ASC'
            )->fetchAll();
        }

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
                "SELECT j.id, j.placement_id, j.journal_date, j.activity_summary, j.status,
                        j.revision_note, j.submitted_at, j.verified_at,
                        p.academic_supervisor_id, p.student_id, u.full_name AS student_name, s.nim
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
                "SELECT a.id, a.placement_id, a.attendance_date, a.check_in_at, a.status,
                        a.notes, a.latitude, a.longitude, a.validated_by_industry_id,
                        u.full_name AS student_name, s.nim
                 FROM attendances a
                 JOIN kpi_placements p ON p.id = a.placement_id
                 JOIN students s ON s.id = p.student_id
                 JOIN users u ON u.id = s.user_id
                 WHERE a.placement_id IN ({$in})
                 ORDER BY a.attendance_date DESC, a.id DESC"
            );
            $st->execute($placementIds);
            $attendances = $st->fetchAll();

            $st = $this->pdo->prepare(
                "SELECT m.id, m.placement_id, m.monitored_at, m.discipline_note, m.progress_note,
                        m.performance_score, m.is_final_evaluation,
                        u.full_name AS student_name, s.nim, iu.full_name AS supervisor_name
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
                "SELECT sup.id, sup.placement_id, sup.supervision_date, sup.type, sup.topic,
                        sup.result, sup.recommendation, sup.follow_up,
                        u.full_name AS student_name, s.nim, lu.full_name AS lecturer_name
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
                "SELECT r.id, r.placement_id, r.title, r.submitted_at, r.admin_check_status,
                        r.missing_items_note, u.full_name AS student_name, s.nim
                 FROM kpi_reports r
                 JOIN kpi_placements p ON p.id = r.placement_id
                 JOIN students s ON s.id = p.student_id
                 JOIN users u ON u.id = s.user_id
                 WHERE r.placement_id IN ({$in})"
            );
            $st->execute($placementIds);
            $reports = $st->fetchAll();
        }

        $myLecturerId = (int) ($user['profile']['lecturer_id'] ?? 0);
        foreach ($journals as &$j) {
            $j['can_review'] = ($role === 'lecturer' && (int) $j['academic_supervisor_id'] === $myLecturerId && $j['status'] === 'submitted');
            $j['is_read_only_scope'] = ($role === 'lecturer' && (int) $j['academic_supervisor_id'] !== $myLecturerId);
            unset($j['academic_supervisor_id']);
        }
        unset($j);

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

        if ($role === 'admin') {
            $notifications = $this->pdo->query(
                'SELECT n.id, n.channel, n.event_type, n.payload, n.delivery_status, n.sent_at,
                        u.full_name AS recipient_name
                 FROM notification_logs n JOIN users u ON u.id = n.user_id
                 ORDER BY n.id DESC LIMIT 20'
            )->fetchAll();
        } else {
            $st = $this->pdo->prepare(
                'SELECT n.id, n.channel, n.event_type, n.payload, n.delivery_status, n.sent_at,
                        u.full_name AS recipient_name
                 FROM notification_logs n JOIN users u ON u.id = n.user_id
                 WHERE n.user_id = :uid ORDER BY n.id DESC LIMIT 15'
            );
            $st->execute([':uid' => $user['id']]);
            $notifications = $st->fetchAll();
        }

        // Sanitize user payload sent to client
        $safeUser = [
            'id'        => (int) $user['id'],
            'role'      => $user['role'],
            'full_name' => $user['full_name'],
            'email'     => $user['email'],
            'profile'   => $user['profile'] ?? [],
        ];

        return [
            'user'                 => $safeUser,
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
        $sql = 'SELECT p.id, p.student_id, p.period_id, p.assigned_institution_id,
                       p.academic_supervisor_id, p.industry_supervisor_id, p.status,
                       p.extended_until, p.completed_at,
                       s.nim, s.study_program_id, su.full_name AS student_name,
                       per.name AS period_name, per.start_date, per.end_date,
                       COALESCE(p.extended_until, per.end_date) AS effective_end_date,
                       asgn_ins.name AS assigned_institution_name,
                       prop_ins.name AS proposed_institution_ref_name,
                       lu.full_name AS academic_supervisor_name,
                       iu.full_name AS industry_supervisor_name
                FROM kpi_placements p
                JOIN students s ON s.id = p.student_id
                JOIN users su ON su.id = s.user_id
                JOIN kpi_periods per ON per.id = p.period_id
                LEFT JOIN institutions asgn_ins ON asgn_ins.id = p.assigned_institution_id
                LEFT JOIN institutions prop_ins ON prop_ins.id = p.proposed_institution_id
                LEFT JOIN lecturers l ON l.id = p.academic_supervisor_id
                LEFT JOIN users lu ON lu.id = l.user_id
                LEFT JOIN industry_supervisors isup ON isup.id = p.industry_supervisor_id
                LEFT JOIN users iu ON iu.id = isup.user_id';

        $params = [];
        if ($user['role'] === 'student') {
            $sql .= ' WHERE p.student_id = :sid';
            $params[':sid'] = (int) ($user['profile']['student_id'] ?? 0);
        } elseif ($user['role'] === 'lecturer') {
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
            if ($user['role'] !== 'admin') {
                unset($r['academic_supervisor_id'], $r['industry_supervisor_id']);
            }
        }
        unset($r);

        return $rows;
    }

    private function assertValidDate(string $date, string $fieldLabel = 'Tanggal'): string
    {
        $date = trim($date);
        if (!preg_match('/^\d{4}-\d{2}-\d{2}$/', $date)) {
            throw new AppException("{$fieldLabel} tidak memiliki format tanggal yang sah.", 422);
        }
        [$y, $m, $d] = array_map('intval', explode('-', $date));
        if (!checkdate($m, $d, $y)) {
            throw new AppException("{$fieldLabel} tidak valid pada kalender.", 422);
        }
        return $date;
    }

    public function verifyRegistration(array $actor, int $studentId, string $decision, string $note): array
    {
        if (!in_array($decision, ['approved', 'returned', 'rejected'], true)) {
            throw new AppException('Keputusan verifikasi pendaftaran tidak valid.', 422);
        }
        $note = trim($note);
        if (in_array($decision, ['returned', 'rejected'], true) && mb_strlen($note) < 5) {
            throw new AppException('Catatan verifikasi wajib diisi minimal 5 karakter untuk pengembalian atau penolakan.', 422);
        }
        if (mb_strlen($note) > 500) {
            throw new AppException('Catatan verifikasi maksimal 500 karakter.', 422);
        }

        $st = $this->pdo->prepare('SELECT user_id FROM students WHERE id = :id');
        $st->execute([':id' => $studentId]);
        $row = $st->fetch();
        if (!$row) {
            throw new AppException('Data pendaftaran mahasiswa tidak ditemukan.', 404);
        }

        $this->pdo->prepare('UPDATE students SET registration_status = :st, verification_note = :note WHERE id = :id')
            ->execute([':st' => $decision, ':note' => $note, ':id' => $studentId]);

        $active = $decision === 'approved' ? 1 : 0;
        $this->pdo->prepare('UPDATE users SET is_active = :act WHERE id = :uid')
            ->execute([':act' => $active, ':uid' => $row['user_id']]);

        Security::audit($this->pdo, (int) $actor['id'], 'registration_verified', "student_id={$studentId};decision={$decision}");

        return ['student_id' => $studentId, 'status' => $decision, 'is_active' => $active];
    }

    public function assignPlacement(array $actor, int $placementId, int $institutionId, int $lecturerId, int $industrySupervisorId, string $status): array
    {
        if ($placementId <= 0 || $institutionId <= 0 || $lecturerId <= 0 || $industrySupervisorId <= 0) {
            throw new AppException('Seluruh pilihan instansi dan pembimbing wajib ditetapkan.', 422);
        }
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

        Security::audit($this->pdo, (int) $actor['id'], 'placement_assigned', "placement_id={$placementId}");

        return ['placement_id' => $placementId, 'status' => $status];
    }

    public function saveJournal(array $user, int $placementId, string $date, string $summary, string $action): array
    {
        $date = $this->assertValidDate($date, 'Tanggal kegiatan jurnal');
        $studentId = (int) ($user['profile']['student_id'] ?? 0);

        $chk = $this->pdo->prepare('SELECT id FROM kpi_placements WHERE id = :pid AND student_id = :sid');
        $chk->execute([':pid' => $placementId, ':sid' => $studentId]);
        if (!$chk->fetch()) {
            Security::audit($this->pdo, (int) $user['id'], 'idor_blocked', 'Percobaan akses penempatan jurnal tidak sah');
            throw new AppException('Data penempatan tidak ditemukan atau tidak berada dalam kewenangan akun Anda.', 403);
        }

        $summary = trim($summary);
        $len = mb_strlen($summary);
        if ($len < 10) {
            throw new AppException('Ringkasan aktivitas harian minimal terdiri atas 10 karakter.', 422);
        }
        if ($len > 4000) {
            throw new AppException('Ringkasan aktivitas harian tidak boleh melebihi 4000 karakter.', 422);
        }

        $newStatus = $action === 'submit' ? 'submitted' : 'draft';

        $ex = $this->pdo->prepare('SELECT id, status FROM daily_journals WHERE placement_id = :pid AND journal_date = :dt');
        $ex->execute([':pid' => $placementId, ':dt' => $date]);
        $existing = $ex->fetch();

        if ($existing) {
            if ($existing['status'] === 'verified') {
                throw new AppException('Jurnal pada tanggal tersebut telah diverifikasi dan dikunci permanen.', 409);
            }
            $upd = $this->pdo->prepare(
                'UPDATE daily_journals
                 SET activity_summary = :sum, status = :st,
                     submitted_at = CASE WHEN :st2 = \'submitted\' THEN CURRENT_TIMESTAMP ELSE submitted_at END,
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

    public function reviewJournal(array $user, int $journalId, string $decision, string $revisionNote): array
    {
        if ($user['role'] !== 'lecturer') {
            throw new AppException('Hanya Dosen Pembimbing Akademik yang berwenang memverifikasi jurnal.', 403);
        }
        $lecturerId = (int) ($user['profile']['lecturer_id'] ?? 0);

        $st = $this->pdo->prepare(
            'SELECT j.id, j.journal_date, j.status, p.academic_supervisor_id,
                    s.user_id AS student_user_id, u.full_name AS student_name
             FROM daily_journals j
             JOIN kpi_placements p ON p.id = j.placement_id
             JOIN students s ON s.id = p.student_id
             JOIN users u ON u.id = s.user_id
             WHERE j.id = :jid LIMIT 1'
        );
        $st->execute([':jid' => $journalId]);
        $journal = $st->fetch();
        if (!$journal) {
            throw new AppException('Entri jurnal tidak ditemukan.', 404);
        }

        if ((int) $journal['academic_supervisor_id'] !== $lecturerId) {
            Security::audit($this->pdo, (int) $user['id'], 'idor_blocked', "Percobaan verifikasi jurnal lintas pembimbing id={$journalId}");
            throw new AppException('Akses ditolak: Anda hanya berwenang memverifikasi jurnal mahasiswa bimbingan yang ditugaskan kepada Anda.', 403);
        }

        if ($decision === 'revision_required') {
            $revisionNote = trim($revisionNote);
            if (mb_strlen($revisionNote) < 5) {
                throw new AppException('Catatan revisi wajib diisi minimal 5 karakter.', 422);
            }
            if (mb_strlen($revisionNote) > 1000) {
                throw new AppException('Catatan revisi maksimal 1000 karakter.', 422);
            }
            $this->pdo->prepare(
                'UPDATE daily_journals SET status = \'revision_required\', revision_note = :note, updated_at = CURRENT_TIMESTAMP WHERE id = :id'
            )->execute([':note' => $revisionNote, ':id' => $journalId]);

            $waResult = $this->wa->send(
                (int) $journal['student_user_id'],
                'journal_revision',
                'rev_' . $journalId . '_' . date('YmdHis'),
                "Yth. {$journal['student_name']}, jurnal KPI tanggal {$journal['journal_date']} memerlukan perbaikan dari Dosen Pembimbing Akademik. Catatan: {$revisionNote}"
            );

            return ['journal_id' => $journalId, 'status' => 'revision_required', 'whatsapp' => $waResult];
        }

        if ($decision === 'verified') {
            $this->pdo->prepare(
                'UPDATE daily_journals SET status = \'verified\', verified_at = CURRENT_TIMESTAMP, verified_by_lecturer_id = :lid, updated_at = CURRENT_TIMESTAMP WHERE id = :id'
            )->execute([':lid' => $lecturerId, ':id' => $journalId]);
            return ['journal_id' => $journalId, 'status' => 'verified'];
        }

        throw new AppException('Keputusan peninjauan jurnal tidak valid.', 422);
    }

    public function recordAttendance(array $user, int $placementId, string $date, string $status, string $notes, ?float $lat, ?float $lng): array
    {
        $date = $this->assertValidDate($date, 'Tanggal kehadiran');
        $studentId = (int) ($user['profile']['student_id'] ?? 0);

        $chk = $this->pdo->prepare('SELECT id FROM kpi_placements WHERE id = :pid AND student_id = :sid');
        $chk->execute([':pid' => $placementId, ':sid' => $studentId]);
        if (!$chk->fetch()) {
            Security::audit($this->pdo, (int) $user['id'], 'idor_blocked', 'Percobaan pencatatan kehadiran lintas akun');
            throw new AppException('Data penempatan tidak sah.', 403);
        }

        if ($lat !== null && ($lat < -90.0 || $lat > 90.0)) {
            throw new AppException('Koordinat garis lintang (latitude) berada di luar rentang valid.', 422);
        }
        if ($lng !== null && ($lng < -180.0 || $lng > 180.0)) {
            throw new AppException('Koordinat garis bujur (longitude) berada di luar rentang valid.', 422);
        }

        $notes = trim($notes);
        if (mb_strlen($notes) > 500) {
            throw new AppException('Catatan kehadiran maksimal 500 karakter.', 422);
        }

        $ex = $this->pdo->prepare('SELECT id FROM attendances WHERE placement_id = :pid AND attendance_date = :dt');
        $ex->execute([':pid' => $placementId, ':dt' => $date]);
        if ($ex->fetch()) {
            throw new AppException('Kehadiran pada tanggal tersebut sudah tercatat sebelumnya.', 409);
        }

        $ins = $this->pdo->prepare(
            'INSERT INTO attendances (placement_id, attendance_date, status, notes, latitude, longitude)
             VALUES (:pid, :dt, :st, :notes, :lat, :lng)'
        );
        $ins->execute([
            ':pid'   => $placementId,
            ':dt'    => $date,
            ':st'    => in_array($status, ['hadir', 'izin', 'sakit', 'alpa'], true) ? $status : 'hadir',
            ':notes' => $notes,
            ':lat'   => $lat,
            ':lng'   => $lng,
        ]);

        return ['id' => (int) $this->pdo->lastInsertId(), 'date' => $date];
    }

    public function saveIndustryMonitoring(array $user, int $placementId, string $discipline, string $progress, ?int $score, bool $isFinal): array
    {
        $indId = (int) ($user['profile']['industry_supervisor_id'] ?? 0);
        $chk = $this->pdo->prepare('SELECT id FROM kpi_placements WHERE id = :pid AND industry_supervisor_id = :isid');
        $chk->execute([':pid' => $placementId, ':isid' => $indId]);
        if (!$chk->fetch()) {
            Security::audit($this->pdo, (int) $user['id'], 'idor_blocked', "Percobaan monitoring instansi tanpa penugasan pid={$placementId}");
            throw new AppException('Anda tidak ditugaskan sebagai Pembimbing Instansi untuk mahasiswa ini.', 403);
        }

        $discipline = trim($discipline);
        $progress   = trim($progress);
        if (mb_strlen($discipline) < 5 || mb_strlen($progress) < 5) {
            throw new AppException('Catatan kedisiplinan dan perkembangan teknis wajib diisi minimal 5 karakter.', 422);
        }
        if (mb_strlen($discipline) > 2000 || mb_strlen($progress) > 2000) {
            throw new AppException('Catatan evaluasi melebihi batas panjang maksimum (2000 karakter).', 422);
        }
        if ($score !== null && ($score < 0 || $score > 100)) {
            throw new AppException('Nilai evaluasi kinerja harus berada pada rentang 0 hingga 100.', 422);
        }

        $ins = $this->pdo->prepare(
            'INSERT INTO industry_monitorings (placement_id, industry_supervisor_id, monitored_at, discipline_note, progress_note, performance_score, is_final_evaluation)
             VALUES (:pid, :isid, CURRENT_DATE, :disc, :prog, :score, :fin)'
        );
        $ins->execute([
            ':pid'   => $placementId,
            ':isid'  => $indId,
            ':disc'  => $discipline,
            ':prog'  => $progress,
            ':score' => $score,
            ':fin'   => $isFinal ? 1 : 0,
        ]);
        return ['id' => (int) $this->pdo->lastInsertId()];
    }

    public function saveSupervision(array $user, int $placementId, string $date, string $type, string $topic, string $result, string $rec, string $followUp): array
    {
        $date = $this->assertValidDate($date, 'Tanggal bimbingan');
        $lecturerId = (int) ($user['profile']['lecturer_id'] ?? 0);

        $chk = $this->pdo->prepare('SELECT id FROM kpi_placements WHERE id = :pid AND academic_supervisor_id = :lid');
        $chk->execute([':pid' => $placementId, ':lid' => $lecturerId]);
        if (!$chk->fetch()) {
            Security::audit($this->pdo, (int) $user['id'], 'idor_blocked', "Percobaan pencatatan bimbingan lintas dosen pid={$placementId}");
            throw new AppException('Akses ditolak: catatan bimbingan hanya dapat dibuat untuk mahasiswa bimbingan resmi Anda.', 403);
        }

        $topic    = trim($topic);
        $result   = trim($result);
        $rec      = trim($rec);
        $followUp = trim($followUp);

        if (mb_strlen($topic) < 3 || mb_strlen($topic) > 200) {
            throw new AppException('Topik bimbingan wajib diisi antara 3 hingga 200 karakter.', 422);
        }
        if (mb_strlen($result) < 5 || mb_strlen($result) > 3000) {
            throw new AppException('Hasil pembahasan bimbingan wajib diisi minimal 5 karakter.', 422);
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
            ':top' => $topic,
            ':res' => $result,
            ':rec' => mb_substr($rec, 0, 500),
            ':fu'  => mb_substr($followUp, 0, 500),
        ]);
        return ['id' => (int) $this->pdo->lastInsertId()];
    }

    public function completePlacement(array $actor, int $placementId): array
    {
        $chk = $this->pdo->prepare('SELECT id FROM kpi_placements WHERE id = :id');
        $chk->execute([':id' => $placementId]);
        if (!$chk->fetch()) {
            throw new AppException('Data penempatan tidak ditemukan.', 404);
        }

        $this->pdo->prepare(
            'UPDATE kpi_placements SET status = \'completed\', completed_at = CURRENT_TIMESTAMP WHERE id = :id'
        )->execute([':id' => $placementId]);

        $this->pdo->prepare(
            'UPDATE kpi_reports SET admin_check_status = \'complete\' WHERE placement_id = :id'
        )->execute([':id' => $placementId]);

        Security::audit($this->pdo, (int) $actor['id'], 'placement_completed', "placement_id={$placementId}");

        return ['placement_id' => $placementId, 'status' => 'completed'];
    }
}
