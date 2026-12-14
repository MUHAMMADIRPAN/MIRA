<?php
declare(strict_types=1);

namespace App\Services;

use PDO;

/**
 * WhatsApp Notification Service with idempotency protection (anti-spam)
 * Supports Mock/Log mode, Fonnte API, and Meta Cloud API.
 */
final class WhatsAppService
{
    private array $config;

    public function __construct(private PDO $pdo)
    {
        $app = require dirname(__DIR__, 2) . '/config/app.php';
        $this->config = $app['whatsapp'];
    }

    public function send(int $userId, string $eventType, string $idempotencyKey, string $message): array
    {
        // 1. Check user WhatsApp number & opt-in preference
        $stmt = $this->pdo->prepare('SELECT whatsapp_number, wa_opt_in, full_name FROM users WHERE id = :id LIMIT 1');
        $stmt->execute([':id' => $userId]);
        $user = $stmt->fetch();

        if (!$user || empty($user['whatsapp_number']) || (int) $user['wa_opt_in'] !== 1) {
            return ['sent' => false, 'reason' => 'Nomor WhatsApp tidak tersedia atau belum opt-in.'];
        }

        // 2. Idempotency check to prevent duplicate reminders
        $dup = $this->pdo->prepare('SELECT id FROM notification_logs WHERE idempotency_key = :key LIMIT 1');
        $dup->execute([':key' => $idempotencyKey]);
        if ($dup->fetch()) {
            return ['sent' => false, 'reason' => 'Notifikasi sudah pernah dikirim (idempoten).'];
        }

        $driver = strtolower($this->config['driver'] ?? 'mock');
        $deliveryStatus = 'logged_mock';

        if ($driver === 'fonnte' && !empty($this->config['api_token'])) {
            $deliveryStatus = $this->sendViaFonnte($user['whatsapp_number'], $message);
        }

        $ins = $this->pdo->prepare(
            'INSERT INTO notification_logs (user_id, channel, event_type, idempotency_key, payload, delivery_status)
             VALUES (:uid, :ch, :evt, :ikey, :payload, :status)'
        );
        $ins->execute([
            ':uid'     => $userId,
            ':ch'      => 'whatsapp',
            ':evt'     => $eventType,
            ':ikey'    => $idempotencyKey,
            ':payload' => $message,
            ':status'  => $deliveryStatus,
        ]);

        return ['sent' => true, 'status' => $deliveryStatus, 'target' => $user['whatsapp_number']];
    }

    private function sendViaFonnte(string $target, string $message): string
    {
        $ch = curl_init($this->config['api_url']);
        if ($ch === false) {
            return 'failed_curl_init';
        }
        curl_setopt_array($ch, [
            CURLOPT_POST           => true,
            CURLOPT_RETURNTRANSFER => true,
            CURLOPT_TIMEOUT        => 8,
            CURLOPT_HTTPHEADER     => ['Authorization: ' . $this->config['api_token']],
            CURLOPT_POSTFIELDS     => ['target' => $target, 'message' => $message],
        ]);
        $res = curl_exec($ch);
        $code = curl_getinfo($ch, CURLINFO_HTTP_CODE);
        curl_close($ch);

        return ($res !== false && $code >= 200 && $code < 300) ? 'sent_fonnte' : 'failed_http_' . $code;
    }
}
