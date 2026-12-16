<?php
declare(strict_types=1);

// Lightweight environment configuration loader without external dependencies
$envPath = dirname(__DIR__) . DIRECTORY_SEPARATOR . '.env';
if (is_file($envPath)) {
    foreach (file($envPath, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES) ?: [] as $line) {
        $line = trim($line);
        if ($line === '' || str_starts_with($line, '#') || !str_contains($line, '=')) {
            continue;
        }
        [$key, $val] = explode('=', $line, 2);
        $key = trim($key);
        $val = trim($val, " \t\n\r\0\x0B\"'");
        if (!isset($_ENV[$key])) {
            $_ENV[$key] = $val;
        }
    }
}

$env = static fn(string $key, string $default = ''): string => $_ENV[$key] ?? (getenv($key) !== false ? (string) getenv($key) : $default);

return [
    'app_name'  => $env('APP_NAME', 'SIMON KPI'),
    'app_env'   => $env('APP_ENV', 'production'),
    'app_debug' => filter_var($env('APP_DEBUG', 'false'), FILTER_VALIDATE_BOOLEAN),
    'app_url'   => $env('APP_URL', 'http://127.0.0.1:8080'),
    'security'  => [
        'session_name'         => $env('SESSION_NAME', 'SIMONKPISESSID'),
        'session_idle_timeout' => max(300, (int) $env('SESSION_IDLE_TIMEOUT', '1800')),
        'session_abs_timeout'  => max(1800, (int) $env('SESSION_ABS_TIMEOUT', '28800')),
        'login_max_attempts'   => max(3, (int) $env('LOGIN_MAX_ATTEMPTS', '5')),
        'login_window_seconds' => max(60, (int) $env('LOGIN_WINDOW_SECONDS', '900')),
        'max_json_bytes'       => max(4096, (int) $env('MAX_JSON_BYTES', '65536')),
    ],
    'db' => [
        'driver'      => $env('DB_DRIVER', 'sqlite'), // sqlite | mysql | pgsql
        'host'        => $env('DB_HOST', '127.0.0.1'),
        'port'        => $env('DB_PORT', '3306'),
        'database'    => $env('DB_DATABASE', 'simon_kpi'),
        'username'    => $env('DB_USERNAME', 'simon_app'),
        'password'    => $env('DB_PASSWORD', ''),
        'sqlite_path' => dirname(__DIR__) . DIRECTORY_SEPARATOR . $env('DB_SQLITE_PATH', 'storage/database/simon_kpi.sqlite'),
    ],
    'whatsapp' => [
        'driver'    => $env('WA_DRIVER', 'mock'), // mock | fonnte | meta
        'api_url'   => $env('WA_API_URL', 'https://api.fonnte.com/send'),
        'api_token' => $env('WA_API_TOKEN', ''),
    ],
];
