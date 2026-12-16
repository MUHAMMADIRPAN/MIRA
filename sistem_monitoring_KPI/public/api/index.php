<?php
declare(strict_types=1);

require_once dirname(__DIR__, 2) . '/app/Core/AppException.php';
require_once dirname(__DIR__, 2) . '/app/Core/Database.php';
require_once dirname(__DIR__, 2) . '/app/Core/Security.php';
require_once dirname(__DIR__, 2) . '/app/Services/WhatsAppService.php';
require_once dirname(__DIR__, 2) . '/app/Services/SimonKpiService.php';

use App\Core\AppException;
use App\Core\Database;
use App\Core\Security;
use App\Services\SimonKpiService;

Security::sendHeaders(true);
Security::startSession();

$method = strtoupper((string) ($_SERVER['REQUEST_METHOD'] ?? 'GET'));
$action = trim((string) ($_GET['action'] ?? ''));

try {
    if (!in_array($method, ['GET', 'POST'], true)) {
        throw new AppException('Metode HTTP tidak diizinkan.', 405);
    }

    $pdo     = Database::connection();
    $service = new SimonKpiService($pdo);
    $input   = $method === 'POST' ? Security::readJsonInput() : [];

    // Enforce origin check and CSRF token verification across ALL state-changing POST requests
    if ($method === 'POST') {
        Security::assertSameOrigin();
        $csrfHeader = $_SERVER['HTTP_X_CSRF_TOKEN'] ?? ($input['csrf_token'] ?? null);
        if (!Security::verifyCsrf(is_string($csrfHeader) ? $csrfHeader : null)) {
            Security::audit($pdo, null, 'csrf_rejected', "action={$action}");
            throw new AppException('Sesi keamanan kedaluwarsa atau tidak valid. Silakan muat ulang halaman.', 419);
        }
    }

    // 1. Public Session Bootstrap
    if ($action === 'session' && $method === 'GET') {
        $user = Security::currentUser($pdo);
        $safeUser = $user ? [
            'id'        => (int) $user['id'],
            'role'      => $user['role'],
            'full_name' => $user['full_name'],
            'email'     => $user['email'],
            'profile'   => $user['profile'] ?? [],
        ] : null;

        echo json_encode([
            'ok'         => true,
            'csrf_token' => Security::csrfToken(),
            'user'       => $safeUser,
        ], JSON_UNESCAPED_UNICODE);
        exit;
    }

    // 2. Hardened Authentication (Rate-Limited & Constant-Time Verification)
    if ($action === 'login' && $method === 'POST') {
        $email    = strtolower(trim((string) ($input['email'] ?? '')));
        $password = (string) ($input['password'] ?? '');

        if ($email === '' || $password === '' || strlen($email) > 150 || strlen($password) > 256) {
            throw new AppException('Masukkan alamat email dan kata sandi yang valid.', 422);
        }

        Security::checkLoginRateLimit($pdo, $email);

        $st = $pdo->prepare('SELECT id, password_hash, is_active, role FROM users WHERE LOWER(email) = :e LIMIT 1');
        $st->execute([':e' => $email]);
        $row = $st->fetch();

        $passwordValid = Security::verifyPasswordConstantTime($password, $row['password_hash'] ?? null);
        if (!$row || !$passwordValid) {
            Security::recordFailedLogin($pdo, $email);
            Security::audit($pdo, $row ? (int) $row['id'] : null, 'login_failed', 'Kredensial tidak cocok');
            throw new AppException('Alamat email atau kata sandi yang Anda masukkan tidak sesuai.', 401);
        }

        if ((int) $row['is_active'] !== 1) {
            Security::audit($pdo, (int) $row['id'], 'login_inactive', 'Akun belum diaktifkan');
            throw new AppException('Akun Anda belum aktif atau sedang dalam proses verifikasi Program Studi.', 403);
        }

        if (password_needs_rehash((string) $row['password_hash'], PASSWORD_DEFAULT)) {
            $pdo->prepare('UPDATE users SET password_hash = :h WHERE id = :id')
                ->execute([':h' => password_hash($password, PASSWORD_DEFAULT), ':id' => $row['id']]);
        }

        Security::clearFailedLogins($pdo, $email);
        $newCsrf = Security::establishAuthenticatedSession((int) $row['id']);
        Security::audit($pdo, (int) $row['id'], 'login_success', 'Autentikasi berhasil');

        $currentUser = Security::currentUser($pdo);
        if (!$currentUser) {
            throw new AppException('Gagal memuat profil sesi pengguna.', 500);
        }

        echo json_encode([
            'ok'         => true,
            'csrf_token' => $newCsrf,
            'data'       => $service->getWorkspaceData($currentUser),
        ], JSON_UNESCAPED_UNICODE);
        exit;
    }

    // 3. Student Account Registration with Input & Password Policy Validation
    if ($action === 'register' && $method === 'POST') {
        $fullName = trim((string) ($input['full_name'] ?? ''));
        $nim      = strtoupper(trim((string) ($input['nim'] ?? '')));
        $email    = strtolower(trim((string) ($input['email'] ?? '')));
        $wa       = preg_replace('/[\s\-]/', '', trim((string) ($input['whatsapp_number'] ?? ''))) ?? '';
        $password = (string) ($input['password'] ?? '');

        if (mb_strlen($fullName) < 3 || mb_strlen($fullName) > 120) {
            throw new AppException('Nama lengkap wajib diisi antara 3 hingga 120 karakter.', 422);
        }
        if (!preg_match('/^[A-Z0-9]{6,20}$/', $nim)) {
            throw new AppException('Format NIM tidak valid (gunakan 6–20 karakter huruf/angka tanpa spasi).', 422);
        }
        if (!filter_var($email, FILTER_VALIDATE_EMAIL) || strlen($email) > 150) {
            throw new AppException('Format alamat email tidak valid.', 422);
        }
        if (!preg_match('/^\+?[0-9]{9,18}$/', $wa)) {
            throw new AppException('Nomor WhatsApp wajib berupa 9–18 digit angka aktif.', 422);
        }
        if (strlen($password) < 8 || strlen($password) > 128 || !preg_match('/[A-Za-z]/', $password) || !preg_match('/[0-9]/', $password)) {
            throw new AppException('Kata sandi minimal 8 karakter dan wajib memuat kombinasi huruf serta angka.', 422);
        }

        Security::checkLoginRateLimit($pdo, 'register:' . $email);

        $dup = $pdo->prepare(
            'SELECT 1 FROM users WHERE LOWER(email) = :e
             UNION
             SELECT 1 FROM students WHERE UPPER(nim) = :nim
             LIMIT 1'
        );
        $dup->execute([':e' => $email, ':nim' => $nim]);
        if ($dup->fetch()) {
            Security::recordFailedLogin($pdo, 'register:' . $email);
            throw new AppException('NIM atau alamat email tersebut sudah terdaftar di dalam sistem.', 409);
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
                ':wa' => ltrim($wa, '+'),
                ':p'  => password_hash($password, PASSWORD_DEFAULT),
            ]);
            $uid = (int) $pdo->lastInsertId();

            $insS = $pdo->prepare(
                'INSERT INTO students (user_id, nim, study_program_id, registration_status)
                 VALUES (:uid, :nim, 1, \'pending_verification\')'
            );
            $insS->execute([':uid' => $uid, ':nim' => $nim]);
            $pdo->commit();
        } catch (\Throwable $txErr) {
            if ($pdo->inTransaction()) {
                $pdo->rollBack();
            }
            throw $txErr;
        }

        Security::audit($pdo, $uid, 'student_registered', "nim={$nim}");
        echo json_encode([
            'ok'      => true,
            'message' => 'Permohonan pendaftaran berhasil dikirim dan sedang menunggu verifikasi Admin Program Studi.',
        ], JSON_UNESCAPED_UNICODE);
        exit;
    }

    // 4. Explicit Session Termination
    if ($action === 'logout' && $method === 'POST') {
        $existingUser = Security::currentUser($pdo);
        if ($existingUser) {
            Security::audit($pdo, (int) $existingUser['id'], 'logout', 'Sesi diakhiri oleh pengguna');
        }
        Security::destroySession();
        Security::startSession();
        echo json_encode([
            'ok'         => true,
            'csrf_token' => Security::csrfToken(),
        ], JSON_UNESCAPED_UNICODE);
        exit;
    }

    // 5. Authenticated Endpoints Guard
    $user = Security::currentUser($pdo);
    if (!$user) {
        throw new AppException('Sesi kerja telah berakhir. Silakan masuk kembali.', 401);
    }

    if ($action === 'workspace' && $method === 'GET') {
        echo json_encode(['ok' => true, 'data' => $service->getWorkspaceData($user)], JSON_UNESCAPED_UNICODE);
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
        echo json_encode(['ok' => true, 'result' => $res, 'data' => $service->getWorkspaceData($user)], JSON_UNESCAPED_UNICODE);
        exit;
    }

    if ($action === 'journal.review' && $method === 'POST') {
        Security::requireRole($user, ['lecturer']);
        $res = $service->reviewJournal(
            $user,
            (int) ($input['journal_id'] ?? 0),
            (string) ($input['decision'] ?? ''),
            (string) ($input['revision_note'] ?? '')
        );
        echo json_encode(['ok' => true, 'result' => $res, 'data' => $service->getWorkspaceData($user)], JSON_UNESCAPED_UNICODE);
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
        echo json_encode(['ok' => true, 'result' => $res, 'data' => $service->getWorkspaceData($user)], JSON_UNESCAPED_UNICODE);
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
        echo json_encode(['ok' => true, 'result' => $res, 'data' => $service->getWorkspaceData($user)], JSON_UNESCAPED_UNICODE);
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
        echo json_encode(['ok' => true, 'result' => $res, 'data' => $service->getWorkspaceData($user)], JSON_UNESCAPED_UNICODE);
        exit;
    }

    if ($action === 'admin.verify_registration' && $method === 'POST') {
        Security::requireRole($user, ['admin']);
        $res = $service->verifyRegistration(
            $user,
            (int) ($input['student_id'] ?? 0),
            (string) ($input['decision'] ?? ''),
            (string) ($input['note'] ?? '')
        );
        echo json_encode(['ok' => true, 'result' => $res, 'data' => $service->getWorkspaceData($user)], JSON_UNESCAPED_UNICODE);
        exit;
    }

    if ($action === 'admin.assign_placement' && $method === 'POST') {
        Security::requireRole($user, ['admin']);
        $res = $service->assignPlacement(
            $user,
            (int) ($input['placement_id'] ?? 0),
            (int) ($input['institution_id'] ?? 0),
            (int) ($input['lecturer_id'] ?? 0),
            (int) ($input['industry_supervisor_id'] ?? 0),
            (string) ($input['status'] ?? 'active')
        );
        echo json_encode(['ok' => true, 'result' => $res, 'data' => $service->getWorkspaceData($user)], JSON_UNESCAPED_UNICODE);
        exit;
    }

    if ($action === 'admin.complete_placement' && $method === 'POST') {
        Security::requireRole($user, ['admin']);
        $res = $service->completePlacement($user, (int) ($input['placement_id'] ?? 0));
        echo json_encode(['ok' => true, 'result' => $res, 'data' => $service->getWorkspaceData($user)], JSON_UNESCAPED_UNICODE);
        exit;
    }

    throw new AppException('Layanan endpoint tidak ditemukan.', 404);
} catch (AppException $e) {
    http_response_code($e->statusCode());
    echo json_encode(['ok' => false, 'error' => $e->getMessage()], JSON_UNESCAPED_UNICODE);
} catch (\Throwable $e) {
    $ref = Security::logInternalError($e);
    http_response_code(500);
    echo json_encode([
        'ok'    => false,
        'error' => "Terjadi gangguan internal pada layanan sistem (Kode Referensi: {$ref}).",
    ], JSON_UNESCAPED_UNICODE);
}
