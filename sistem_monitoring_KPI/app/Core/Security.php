<?php
declare(strict_types=1);

namespace App\Core;

use PDO;
use Throwable;

final class Security
{
    // Precomputed bcrypt cost-10 dummy hash for constant-time user enumeration protection
    private const DUMMY_BCRYPT_HASH = '$2y$10$usesomesillystringfore7hnbRJHxXVLeakoG8K30oukPsA.ztMG';

    private static ?array $config = null;

    private static function config(): array
    {
        if (self::$config === null) {
            self::$config = require dirname(__DIR__, 2) . '/config/app.php';
        }
        return self::$config;
    }

    /**
     * Emit standardized OWASP HTTP security headers.
     */
    public static function sendHeaders(bool $isApi = false): void
    {
        if (headers_sent()) {
            return;
        }

        header_remove('X-Powered-By');
        header('X-Content-Type-Options: nosniff');
        header('X-Frame-Options: DENY');
        header('Referrer-Policy: strict-origin-when-cross-origin');
        header('Permissions-Policy: accelerometer=(), camera=(), geolocation=(self), gyroscope=(), magnetometer=(), microphone=(), payment=(), usb=()');
        header('Cross-Origin-Opener-Policy: same-origin');
        header('Cross-Origin-Resource-Policy: same-origin');

        if (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off') {
            header('Strict-Transport-Security: max-age=31536000; includeSubDomains');
        }

        if ($isApi) {
            header('Content-Type: application/json; charset=utf-8');
            header('Cache-Control: no-store, no-cache, must-revalidate, max-age=0');
            header('Pragma: no-cache');
            header("Content-Security-Policy: default-src 'none'; frame-ancestors 'none'");
        } else {
            header('Content-Type: text/html; charset=utf-8');
            header('Cache-Control: no-cache, must-revalidate');
            header(
                "Content-Security-Policy: default-src 'self'; script-src 'self'; style-src 'self'; " .
                "img-src 'self' data:; font-src 'self'; connect-src 'self'; manifest-src 'self'; " .
                "worker-src 'self'; object-src 'none'; frame-ancestors 'none'; base-uri 'self'; form-action 'self'"
            );
        }
    }

    public static function startSession(): void
    {
        if (session_status() === PHP_SESSION_NONE) {
            $sec = self::config()['security'];
            $isHttps = (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off')
                || (($_SERVER['HTTP_X_FORWARDED_PROTO'] ?? '') === 'https');

            ini_set('session.use_strict_mode', '1');
            ini_set('session.use_only_cookies', '1');
            ini_set('session.cookie_httponly', '1');

            session_name($sec['session_name']);
            session_set_cookie_params([
                'lifetime' => 0,
                'path'     => '/',
                'httponly' => true,
                'samesite' => 'Lax',
                'secure'   => $isHttps,
            ]);
            session_start();
        }

        self::enforceSessionIntegrity();
    }

    private static function enforceSessionIntegrity(): void
    {
        if (empty($_SESSION['user_id'])) {
            return;
        }

        $sec = self::config()['security'];
        $now = time();
        $uaHash = self::userAgentHash();

        $expectedUa = $_SESSION['ua_hash'] ?? '';
        $lastActive = (int) ($_SESSION['last_activity'] ?? 0);
        $startedAt  = (int) ($_SESSION['auth_started_at'] ?? 0);

        $idleExpired = $lastActive > 0 && ($now - $lastActive) > $sec['session_idle_timeout'];
        $absExpired  = $startedAt > 0 && ($now - $startedAt) > $sec['session_abs_timeout'];
        $uaMismatch  = $expectedUa !== '' && !hash_equals($expectedUa, $uaHash);

        if ($idleExpired || $absExpired || $uaMismatch) {
            self::destroySession();
            self::startSession();
            return;
        }

        $_SESSION['last_activity'] = $now;
    }

    public static function establishAuthenticatedSession(int $userId): string
    {
        self::startSession();
        session_regenerate_id(true);
        $now = time();
        $_SESSION['user_id']         = $userId;
        $_SESSION['auth_started_at'] = $now;
        $_SESSION['last_activity']   = $now;
        $_SESSION['ua_hash']         = self::userAgentHash();
        $_SESSION['csrf_token']      = bin2hex(random_bytes(32));

        return $_SESSION['csrf_token'];
    }

    public static function destroySession(): void
    {
        if (session_status() === PHP_SESSION_NONE) {
            return;
        }

        $_SESSION = [];
        if (ini_get('session.use_cookies')) {
            $params = session_get_cookie_params();
            setcookie(
                session_name(),
                '',
                [
                    'expires'  => time() - 42000,
                    'path'     => $params['path'] ?: '/',
                    'domain'   => $params['domain'] ?: '',
                    'secure'   => (bool) $params['secure'],
                    'httponly' => (bool) $params['httponly'],
                    'samesite' => $params['samesite'] ?: 'Lax',
                ]
            );
        }
        session_destroy();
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
        return is_string($token)
            && strlen($token) >= 32
            && !empty($_SESSION['csrf_token'])
            && hash_equals($_SESSION['csrf_token'], $token);
    }

    /**
     * Defense-in-depth same-origin check for state-changing HTTP requests.
     */
    public static function assertSameOrigin(): void
    {
        $secFetchSite = strtolower((string) ($_SERVER['HTTP_SEC_FETCH_SITE'] ?? ''));
        if ($secFetchSite !== '' && !in_array($secFetchSite, ['same-origin', 'none'], true)) {
            throw new AppException('Permintaan lintas domain ditolak.', 403);
        }

        $origin = (string) ($_SERVER['HTTP_ORIGIN'] ?? '');
        $host   = strtolower((string) ($_SERVER['HTTP_HOST'] ?? ''));
        if ($origin !== '' && $host !== '') {
            $originHost = strtolower((string) parse_url($origin, PHP_URL_HOST));
            $originPort = parse_url($origin, PHP_URL_PORT);
            $originAuthority = $originPort ? "{$originHost}:{$originPort}" : $originHost;
            if ($originHost !== '' && $originAuthority !== $host && $originHost !== explode(':', $host)[0]) {
                throw new AppException('Asal permintaan tidak diizinkan.', 403);
            }
        }
    }

    /**
     * Parse and validate bounded JSON request body.
     */
    public static function readJsonInput(): array
    {
        $maxBytes = self::config()['security']['max_json_bytes'];
        $contentLength = isset($_SERVER['CONTENT_LENGTH']) ? (int) $_SERVER['CONTENT_LENGTH'] : 0;
        if ($contentLength > $maxBytes) {
            throw new AppException('Ukuran data permintaan melebihi batas keamanan.', 413);
        }

        $raw = file_get_contents('php://input', false, null, 0, $maxBytes + 1);
        if ($raw === false || $raw === '') {
            return [];
        }
        if (strlen($raw) > $maxBytes) {
            throw new AppException('Ukuran data permintaan melebihi batas keamanan.', 413);
        }

        $decoded = json_decode($raw, true);
        if (!is_array($decoded)) {
            throw new AppException('Format payload JSON tidak valid.', 400);
        }
        return $decoded;
    }

    public static function verifyPasswordConstantTime(string $password, ?string $hash): bool
    {
        $targetHash = (is_string($hash) && $hash !== '') ? $hash : self::DUMMY_BCRYPT_HASH;
        $valid = password_verify($password, $targetHash);
        return $hash !== null && $hash !== '' && $valid;
    }

    public static function checkLoginRateLimit(PDO $pdo, string $email): void
    {
        $sec = self::config()['security'];
        $windowStart = time() - $sec['login_window_seconds'];
        $acctKey = self::throttleKey($email);
        $ipKey   = self::ipThrottleKey();

        // Opportunistic cleanup of expired throttle records
        $pdo->prepare('DELETE FROM auth_rate_limits WHERE attempted_at < :cutoff')
            ->execute([':cutoff' => $windowStart]);

        $st = $pdo->prepare('SELECT COUNT(*) FROM auth_rate_limits WHERE throttle_key = :k AND attempted_at >= :cutoff');
        $st->execute([':k' => $acctKey, ':cutoff' => $windowStart]);
        $acctCount = (int) $st->fetchColumn();

        $st->execute([':k' => $ipKey, ':cutoff' => $windowStart]);
        $ipCount = (int) $st->fetchColumn();

        if ($acctCount >= $sec['login_max_attempts'] || $ipCount >= ($sec['login_max_attempts'] * 3)) {
            header('Retry-After: ' . $sec['login_window_seconds']);
            self::audit($pdo, null, 'login_throttled', 'Batas percobaan login terlampaui');
            throw new AppException('Terlalu banyak percobaan masuk gagal. Silakan tunggu beberapa menit sebelum mencoba lagi.', 429);
        }
    }

    public static function recordFailedLogin(PDO $pdo, string $email): void
    {
        $now = time();
        $ins = $pdo->prepare('INSERT INTO auth_rate_limits (throttle_key, attempted_at) VALUES (:k, :t)');
        $ins->execute([':k' => self::throttleKey($email), ':t' => $now]);
        $ins->execute([':k' => self::ipThrottleKey(), ':t' => $now]);
    }

    public static function clearFailedLogins(PDO $pdo, string $email): void
    {
        $pdo->prepare('DELETE FROM auth_rate_limits WHERE throttle_key = :k')
            ->execute([':k' => self::throttleKey($email)]);
    }

    private static function throttleKey(string $email): string
    {
        return hash('sha256', 'acct|' . self::clientIp() . '|' . strtolower(trim($email)));
    }

    private static function ipThrottleKey(): string
    {
        return hash('sha256', 'ip|' . self::clientIp());
    }

    public static function clientIp(): string
    {
        $ip = (string) ($_SERVER['REMOTE_ADDR'] ?? '0.0.0.0');
        return substr($ip, 0, 64);
    }

    private static function userAgentHash(): string
    {
        return hash('sha256', (string) ($_SERVER['HTTP_USER_AGENT'] ?? 'unknown'));
    }

    public static function audit(PDO $pdo, ?int $userId, string $eventCode, string $note = ''): void
    {
        try {
            $ua = substr((string) ($_SERVER['HTTP_USER_AGENT'] ?? ''), 0, 250);
            $st = $pdo->prepare(
                'INSERT INTO security_audit_logs (user_id, event_code, ip_address, user_agent, context_note)
                 VALUES (:uid, :evt, :ip, :ua, :note)'
            );
            $st->execute([
                ':uid'  => $userId,
                ':evt'  => substr($eventCode, 0, 60),
                ':ip'   => self::clientIp(),
                ':ua'   => $ua,
                ':note' => substr($note, 0, 250),
            ]);
        } catch (Throwable) {
            // Never fail the primary request if audit write encounters a transient lock
        }
    }

    public static function logInternalError(Throwable $e): string
    {
        $ref = strtoupper(bin2hex(random_bytes(4)));
        $logDir = dirname(__DIR__, 2) . '/storage/logs';
        if (!is_dir($logDir)) {
            @mkdir($logDir, 0750, true);
        }
        $entry = sprintf(
            "[%s] [REF:%s] %s: %s in %s:%d\n",
            date('Y-m-d H:i:s'),
            $ref,
            $e::class,
            $e->getMessage(),
            basename($e->getFile()),
            $e->getLine()
        );
        @file_put_contents($logDir . '/error.log', $entry, FILE_APPEND | LOCK_EX);
        return $ref;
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
        $stmt->execute([':id' => (int) $userId]);
        $user = $stmt->fetch();
        if (!$user || (int) $user['is_active'] !== 1) {
            self::destroySession();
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
            throw new AppException('Autentikasi diperlukan.', 401);
        }
        if (!in_array($user['role'], $allowedRoles, true)) {
            throw new AppException('Anda tidak memiliki izin untuk mengakses tindakan ini.', 403);
        }
    }
}
