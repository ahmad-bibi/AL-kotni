<?php

namespace App\Core;

abstract class BaseController
{
    /// Helper methods to get authenticated user info
    protected function userId(): ?int
    {
        return isset($_SERVER['user_id'])
            ? (int) $_SERVER['user_id']
            : null;
    }

    /// Helper method to get the current authenticated user's role
    protected function userRole(): ?string
    {
        $user = $this->currentUser();

        return $user['role'] ?? null;
    }

    /// Helper method to get the current authenticated user
    protected function currentUser(): ?array
    {
        if (!isset($_SERVER['user_id'])) {
            return null;
        }

        // يمكن تخزين المستخدم كامل في session لتجنب استعلام قاعدة البيانات
        if (isset($_SESSION['user_data'])) {
            return $_SESSION['user_data'];
        }

        return (new \App\Services\AuthService(
            new \App\Repositories\UserRepository()
        ))->getUserById(
            (int) $_SERVER['user_id']
        );
    }

    /// Helper methods for sending responses
    protected function json(array $data, int $status = 200): void
    {
        Response::json($data, $status);
    }

    protected function success(
        array $data = [],
        string $message = 'Success',
        int $status = 200
    ): void {
        Response::success($data, $message, $status);
    }

    protected function error(
        string $message,
        int $status = 400
    ): void {
        Response::error($message, $status);
    }
}
