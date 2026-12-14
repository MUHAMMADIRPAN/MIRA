<?php
declare(strict_types=1);

namespace App\Core;

use PDO;
use RuntimeException;

final class Database
{
    private static ?PDO $pdo = null;

    public static function connection(): PDO
    {
        if (self::$pdo !== null) {
            return self::$pdo;
        }

        $config = require dirname(__DIR__, 2) . '/config/app.php';
        $db = $config['db'];
        $driver = strtolower($db['driver']);

        if ($driver === 'sqlite') {
            $dir = dirname($db['sqlite_path']);
            if (!is_dir($dir)) {
                mkdir($dir, 0775, true);
            }
            $isNew = !is_file($db['sqlite_path']);
            $pdo = new PDO('sqlite:' . $db['sqlite_path'], null, null, [
                PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
                PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
                PDO::ATTR_EMULATE_PREPARES   => false,
            ]);
            $pdo->exec('PRAGMA foreign_keys = ON;');
            self::$pdo = $pdo;

            if ($isNew) {
                $schema = file_get_contents(dirname(__DIR__, 2) . '/database/migrations/001_schema_sqlite.sql');
                if ($schema !== false) {
                    $pdo->exec($schema);
                }
                require_once dirname(__DIR__, 2) . '/database/seeds/Seeder.php';
                \Database\Seeds\Seeder::run($pdo);
            }
            return self::$pdo;
        }

        if ($driver === 'mysql') {
            $dsn = sprintf('mysql:host=%s;port=%s;dbname=%s;charset=utf8mb4', $db['host'], $db['port'], $db['database']);
        } elseif ($driver === 'pgsql') {
            $dsn = sprintf('pgsql:host=%s;port=%s;dbname=%s', $db['host'], $db['port'] ?: '5432', $db['database']);
        } else {
            throw new RuntimeException("Driver database tidak didukung: {$driver}");
        }

        self::$pdo = new PDO($dsn, $db['username'], $db['password'], [
            PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            PDO::ATTR_EMULATE_PREPARES   => false,
        ]);

        return self::$pdo;
    }
}
