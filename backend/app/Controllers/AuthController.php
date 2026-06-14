<?php

namespace App\Controllers;

use App\Core\BaseController;
use App\Core\Request;
use App\Services\AuthService;
use App\Repositories\UserRepository;
use App\Requests\RegisterRequest;
use App\Requests\LoginRequest;

class AuthController extends BaseController
{
    private AuthService $authService;

    public function __construct()
    {
        $this->authService = new AuthService(new UserRepository());
    }

    public function register(Request $request): void
    {
        try {
            $data = RegisterRequest::validate($request);
            $result = $this->authService->register($data);

            $this->success([
                'user'  => $result['user'],
                'token' => $result['token']
            ], 'User registered', 201);
        } catch (\Exception $e) {
            $this->error($e->getMessage(), 400);
        }
    }

    public function login(Request $request): void
    {
        try {
            $data = LoginRequest::validate($request);
            $result = $this->authService->login($data['email'], $data['password']);

            $this->success([
                'user'  => $result['user'],
                'token' => $result['token']
            ], 'Login successful');
        } catch (\Exception $e) {
            $this->error($e->getMessage(), 401);
        }
    }

    public function logout(Request $request): void
    {
        // مع JWT لا نحتاج لتدمير الجلسة، لكن يمكن إضافة قائمة سوداء لاحقاً
        $this->success([], 'Logged out');
    }

    public function me(Request $request): void
    {
        $user = $this->currentUser();
        if (!$user) {
            $this->error('Unauthorized', 401);
        }
        $this->success($user, 'Current user');
    }
}