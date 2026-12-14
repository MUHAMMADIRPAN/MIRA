<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');

require_once dirname(__DIR__, 2) . '/app/Core/Database.php';
require_once dirname(__DIR__, 2) . '/app/Core/Security.php';
require_once dirname(__DIR__, 2) . '/app/Services/WhatsAppService.php';
require_once dirname(__DIR__, 2) . '/app/Services/SimonKpiService.php';

use App\Core\Database;
use App\Core\Security;
use App\Services\SimonKpiService;

Security::startSession();

$pdo = Database::connection();
$service = new SimonKpiService($pdo);
$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
$action = $_GET['action'] ?? '';

$input = json_decode(file_get_contents('php://input') ?: '{}', true);
if (!is_array($input)) {
    $input = [];
}

try {
    // Public endpoints
    if ($action === 'session' && $method === 'GET') {
        $user = Security::currentUser($pdo);
        echo json_encode([
            'ok'         => true,
            'csrf_token' => Security::csrfToken(),
            'user'       => $user,
        ]);
        exit;
    }

    if ($action === 'login' && $method === 'POST') {
        $email = trim((string) ($input['email'] ?? ''));
        $password = (string) ($input['password'] ?? '');

        $st = $pdo->prepare('SELECT id, password_hash, is_active, role FROM users WHERE email = :e LIMIT 1');
        $st->execute([':e' => $email]);
        $row = $st->fetch();

        if (!$row || !password_verify($password, $row['password_hash'])) {
            http_response_code(401);
            echo json_encode(['ok' => false, 'error' => 'Email atau kata sandi salah.']);
            exit;
        }
        if ((int) $row['is_active'] !== 1) {
            http_response_code(403);
            echo json_encode(['ok' => false, 'error' => 'Akun Anda belum aktif / menunggu verifikasi Admin.']);
            exit;
        }

        session_regenerate_id(true);
        $_SESSION['user_id'] = (int) $row['id'];
        echo json_encode([
            'ok'         => true,
            'csrf_token' => Security::csrfToken(),
            'data'       => $service->getWorkspaceData(Security::currentUser($pdo)),
        ]);
        exit;
    }

    if ($action === 'register' && $method === 'POST') {
        $fullName = trim((string) ($input['full_name'] ?? ''));
        $nim = trim((string) ($input['nim'] ?? ''));
        $email = trim((string) ($input['email'] ?? ''));
        $wa = trim((string) ($input['whatsapp_number'] ?? ''));
        $password = (string) ($input['password'] ?? '');

        if ($fullName === '' || $nim === '' || $email === '' || strlen($password) < 6) {
            http_response_code(422);
            echo json_encode(['ok' => false, 'error' => 'Lengkapi nama, NIM, email, dan kata sandi (min. 6 karakter).']);
            exit;
        }

        $pdo->beginTransaction();
        try {
            $insU = $pdo->prepare(
                'INSERT INTO users (role, full_name, email, whatsapp_number, wa_opt_in, password_hash, is_active)
                 VALUES (\'student\', :n, :e, :wa, 1, :p, 0)'
            );
            $insU->execute([
                ':n'  => $fullName,
                ':e'  => $email,
                ':wa' => $wa,
                ':p'  => password_hash($password, PASSWORD_DEFAULT),
            ]);
            $uid = (int) $pdo->lastInsertId();

            $insS = $pdo->prepare(
                'INSERT INTO students (user_id, nim, study_program_id, registration_status)
                 VALUES (:uid, :nim, 1, \'pending_verification\')'
            );
            $insS->execute([':uid' => $uid, ':nim' => $nim]);
            $pdo->commit();
        } catch (\Throwable $e) {
            $pdo->rollBack();
            http_response_code(409);
            echo json_encode(['ok' => false, 'error' => 'NIM atau email sudah terdaftar.']);
            exit;
        }

        echo json_encode(['ok' => true, 'message' => 'Pendaftaran terkirim! Status: Menunggu verifikasi Admin.']);
        exit;
    }

    if ($action === 'logout' && $method === 'POST') {
        $_SESSION = [];
        session_destroy();
        echo json_encode(['ok' => true]);
        exit;
    }

    // Authenticated endpoints
    $user = Security::currentUser($pdo);
    if (!$user) {
        http_response_code(401);
        echo json_encode(['ok' => false, 'error' => 'Sesi berakhir. Silakan login kembali.']);
        exit;
    }

    // CSRF validation for all state-changing requests
    if ($method === 'POST') {
        $csrfHeader = $_SERVER['HTTP_X_CSRF_TOKEN'] ?? ($input['csrf_token'] ?? null);
        if (!Security::verifyCsrf($csrfHeader)) {
            http_response_code(419);
            echo json_encode(['ok' => false, 'error' => 'Token keamanan (CSRF) tidak valid. Muat ulang halaman.']);
            exit;
        }
    }

    if ($action === 'workspace' && $method === 'GET') {
        echo json_encode(['ok' => true, 'data' => $service->getWorkspaceData($user)]);
        exit;
    }

    if ($action === 'journal.save' && $method === 'POST') {
        Security::requireRole($user, ['student']);
        $res = $service->saveJournal(
            $user,
            (int) ($input['placement_id'] ?? 0),
            (string) ($input['journal_date'] ?? date('Y-m-d')),
            (string) ($input['activity_summary'] ?? ''),
            (string) ($input['mode'] ?? 'draft')
        );
        echo json_encode(['ok' => true, 'result' => $res, 'data' => $service->getWorkspaceData($user)]);
        exit;
    }

    if ($action === 'journal.review' && $method === 'POST') {
        // Explicit RBAC: ONLY lecturer (DPA); industry_supervisor is strictly rejected!
        Security::requireRole($user, ['lecturer']);
        $res = $service->reviewJournal(
            $user,
            (int) ($input['journal_id'] ?? 0),
            (string) ($input['decision'] ?? ''),
            (string) ($input['revision_note'] ?? '')
        );
        echo json_encode(['ok' => true, 'result' => $res, 'data' => $service->getWorkspaceData($user)]);
        exit;
    }

    if ($action === 'attendance.record' && $method === 'POST') {
        Security::requireRole($user, ['student']);
        $res = $service->recordAttendance(
            $user,
            (int) ($input['placement_id'] ?? 0),
            (string) ($input['attendance_date'] ?? date('Y-m-d')),
            (string) ($input['status'] ?? 'hadir'),
            (string) ($input['notes'] ?? ''),
            isset($input['latitude']) && $input['latitude'] !== '' ? (float) $input['latitude'] : null,
            isset($input['longitude']) && $input['longitude'] !== '' ? (float) $input['longitude'] : null
        );
        echo json_encode(['ok' => true, 'result' => $res, 'data' => $service->getWorkspaceData($user)]);
        exit;
    }

    if ($action === 'monitoring.save' && $method === 'POST') {
        Security::requireRole($user, ['industry_supervisor']);
        $res = $service->saveIndustryMonitoring(
            $user,
            (int) ($input['placement_id'] ?? 0),
            (string) ($input['discipline_note'] ?? ''),
            (string) ($input['progress_note'] ?? ''),
            isset($input['performance_score']) && $input['performance_score'] !== '' ? (int) $input['performance_score'] : null,
            !empty($input['is_final_evaluation'])
        );
        echo json_encode(['ok' => true, 'result' => $res, 'data' => $service->getWorkspaceData($user)]);
        exit;
    }

    if ($action === 'supervision.save' && $method === 'POST') {
        Security::requireRole($user, ['lecturer']);
        $res = $service->saveSupervision(
            $user,
            (int) ($input['placement_id'] ?? 0),
            (string) ($input['supervision_date'] ?? date('Y-m-d')),
            (string) ($input['type'] ?? 'daring'),
            (string) ($input['topic'] ?? ''),
            (string) ($input['result'] ?? ''),
            (string) ($input['recommendation'] ?? ''),
            (string) ($input['follow_up'] ?? '')
        );
        echo json_encode(['ok' => true, 'result' => $res, 'data' => $service->getWorkspaceData($user)]);
        exit;
    }

    if ($action === 'admin.verify_registration' && $method === 'POST') {
        Security::requireRole($user, ['admin']);
        $res = $service->verifyRegistration(
            (int) ($input['student_id'] ?? 0),
            (string) ($input['decision'] ?? ''),
            (string) ($input['note'] ?? '')
        );
        echo json_encode(['ok' => true, 'result' => $res, 'data' => $service->getWorkspaceData($user)]);
        exit;
    }

    if ($action === 'admin.assign_placement' && $method === 'POST') {
        Security::requireRole($user, ['admin']);
        $res = $service->assignPlacement(
            (int) ($input['placement_id'] ?? 0),
            (int) ($input['institution_id'] ?? 0),
            (int) ($input['lecturer_id'] ?? 0),
            (int) ($input['industry_supervisor_id'] ?? 0),
            (string) ($input['status'] ?? 'active')
        );
        echo json_encode(['ok' => true, 'result' => $res, 'data' => $service->getWorkspaceData($user)]);
        exit;
    }

    if ($action === 'admin.complete_placement' && $method === 'POST') {
        Security::requireRole($user, ['admin']);
        $res = $service->completePlacement((int) ($input['placement_id'] ?? 0));
        echo json_encode(['ok' => true, 'result' => $res, 'data' => $service->getWorkspaceData($user)]);
        exit;
    }

    http_response_code(404);
    echo json_encode(['ok' => false, 'error' => 'Endpoint tidak ditemukan.']);
} catch (\Throwable $e) {
    if (http_response_code() === 200) {
        http_response_code(400);
    }
    echo json_encode(['ok' => false, 'error' => $e->getMessage()]);
}
