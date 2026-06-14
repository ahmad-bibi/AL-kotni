<?php

namespace App\Middlewares;

use App\Core\Response;
use App\Services\AuthService;
use App\Repositories\UserRepository;

class AuthMiddleware
{
    public function handle(): void
    {
        $headers = getallheaders();
        $authHeader = $headers['Authorization'] ?? '';

        // check midd and jwt
        // var_dump(getallheaders());
        // die();


        if (!str_starts_with($authHeader, 'Bearer ')) {
            Response::error('Unauthorized', 401);
        }

        $token = substr($authHeader, 7);

        $token = substr($authHeader, 7);

        // var_dump($token);
        // die();

        $authService = new AuthService(new UserRepository());
        $payload = $authService->validateToken($token);
        
        // var_dump($payload);
        // die();

        
        if (!$payload) {
            Response::error('Token expired or invalid', 401);
        }

        // تخزين بيانات المستخدم لاستخدامها في المتحكمات
        $_SERVER['user_id'] = $payload['user_id'];
        $_SERVER['user_email'] = $payload['email'];
    }
}