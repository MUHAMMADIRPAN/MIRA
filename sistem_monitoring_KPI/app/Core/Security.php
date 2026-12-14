<?php
declare(strict_types=1);

namespace App\Core;

use PDO;

final class Security
{
    public static function startSession(): void
    {
        if (session_status() === PHP_SESSION_NONE) {
            session_set_cookie_params([
                'httponly' => true,
                'samesite' => 'Lax',
                'secure'   => !empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off',
            ]);
            session_start();
        }
    }

    public static function csrfToken(): string
    {
        self::startSession();
        if (empty($_SESSION['csrf_token'])) {
            $_SESSION['csrf_token'] = bin2hex(random_bytes(32));
        }
        return $_SESSION['csrf_token'];
    }

    public static function verifyCsrf(?string $token): bool
    {
        self::startSession();
        return is_string($token) && !empty($_SESSION['csrf_token']) && hash_equals($_SESSION['csrf_token'], $token);
    }

    public static function e(?string $value): string
    {
        return htmlspecialchars((string) $value, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
    }

    public static function currentUser(PDO $pdo): ?array
    {
        self::startSession();
        $userId = $_SESSION['user_id'] ?? null;
        if (!$userId) {
            return null;
        }

        $stmt = $pdo->prepare('SELECT id, role, full_name, email, whatsapp_number, wa_opt_in, is_active FROM users WHERE id = :id LIMIT 1');
        $stmt->execute([':id' => $userId]);
        $user = $stmt->fetch();
        if (!$user || (int) $user['is_active'] !== 1) {
            return null;
        }

        if ($user['role'] === 'student') {
            $s = $pdo->prepare('SELECT id AS student_id, nim, study_program_id, registration_status, verification_note FROM students WHERE user_id = :uid LIMIT 1');
            $s->execute([':uid' => $user['id']]);
            $user['profile'] = $s->fetch() ?: [];
        } elseif ($user['role'] === 'lecturer') {
            $l = $pdo->prepare('SELECT id AS lecturer_id, nidn, study_program_id FROM lecturers WHERE user_id = :uid LIMIT 1');
            $l->execute([':uid' => $user['id']]);
            $user['profile'] = $l->fetch() ?: [];
        } elseif ($user['role'] === 'industry_supervisor') {
            $i = $pdo->prepare('SELECT id AS industry_supervisor_id, institution_id, position FROM industry_supervisors WHERE user_id = :uid LIMIT 1');
            $i->execute([':uid' => $user['id']]);
            $user['profile'] = $i->fetch() ?: [];
        } else {
            $user['profile'] = [];
        }

        return $user;
    }

    /**
     * Enforce strict role access.
     * @param list<string> $allowedRoles
     */
    public static function requireRole(?array $user, array $allowedRoles): void
    {
        if (!$user) {
            http_response_code(401);
            echo json_encode(['ok' => false, 'error' => 'Autentikasi diperlukan.']);
            exit;
        }
        if (!in_array($user['role'], $allowedRoles, true)) {
            http_response_code(403);
            echo json_encode(['ok' => false, 'error' => 'Akses ditolak untuk peran Anda.']);
            exit;
        }
    }
}
