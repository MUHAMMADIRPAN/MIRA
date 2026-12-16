<?php
declare(strict_types=1);

/**
 * CLI Cron Job: Deteksi Keterlambatan Jurnal Harian & Kirim Pengingat WhatsApp
 * Jalankan harian via Task Scheduler / Cron: php cron/reminder_journal.php
 */

if (PHP_SAPI !== 'cli') {
    http_response_code(403);
    exit('Forbidden');
}

require_once dirname(__DIR__) . '/app/Core/Database.php';
require_once dirname(__DIR__) . '/app/Services/WhatsAppService.php';

use App\Core\Database;
use App\Services\WhatsAppService;

$pdo = Database::connection();
$wa = new WhatsAppService($pdo);
$today = date('Y-m-d');

$sql = "SELECT p.id AS placement_id, u.id AS user_id, u.full_name, per.journal_deadline_time
        FROM kpi_placements p
        JOIN students s ON s.id = p.student_id
        JOIN users u ON u.id = s.user_id
        JOIN kpi_periods per ON per.id = p.period_id
        WHERE p.status = 'active'
          AND :today BETWEEN per.start_date AND COALESCE(p.extended_until, per.end_date)
          AND NOT EXISTS (
              SELECT 1 FROM daily_journals j
              WHERE j.placement_id = p.id AND j.journal_date = :today2 AND j.status IN ('submitted', 'verified')
          )";

$st = $pdo->prepare($sql);
$st->execute([':today' => $today, ':today2' => $today]);
$lateStudents = $st->fetchAll();

$sent = 0;
foreach ($lateStudents as $row) {
    $res = $wa->send(
        (int) $row['user_id'],
        'journal_late_reminder',
        'late_' . $row['placement_id'] . '_' . $today,
        "Pengingat SIMON KPI: Halo {$row['full_name']}, Anda belum mengirimkan jurnal harian KPI untuk tanggal {$today}. Mohon segera lengkapi sebelum batas waktu ({$row['journal_deadline_time']})."
    );
    if (!empty($res['sent'])) {
        $sent++;
    }
}

echo "[SIMON KPI Cron] Tanggal {$today}: terdeteksi " . count($lateStudents) . " mahasiswa belum kirim jurnal, {$sent} notifikasi WA diproses.\n";
