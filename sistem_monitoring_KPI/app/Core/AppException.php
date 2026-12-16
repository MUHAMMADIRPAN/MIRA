<?php
declare(strict_types=1);

namespace App\Core;

use RuntimeException;

/**
 * Domain exception carrying an HTTP status code and a user-safe error message.
 * Internal system/database exceptions must never use this class directly.
 */
final class AppException extends RuntimeException
{
    public function __construct(
        string $message,
        private readonly int $statusCode = 400
    ) {
        parent::__construct($message);
    }

    public function statusCode(): int
    {
        return $this->statusCode;
    }
}
