<?php

namespace App\Services;

use App\Repositories\UserRepository;
use Firebase\JWT\JWT;
use Firebase\JWT\Key;
use Exception;

class AuthService
{
    private string $secretKey;
    private int $expiry;

    public function __construct(
        private UserRepository $users
    ) {
        $config = require __DIR__ . '/../../config/app.php';
        $this->secretKey = $config['jwt_secret'];
        $this->expiry = $config['jwt_expiry'];
    }

    public function register(array $data): array
    {
        $existingUser = $this->users->findByEmail($data['email']);
        if ($existingUser) {
            throw new Exception('Email already exists');
        }

        $data['password'] = password_hash($data['password'], PASSWORD_BCRYPT);
        $userId = $this->users->create($data);
        $user = $this->users->findById($userId);

        return [
            'user'  => $user,
            'token' => $this->generateToken($user)
        ];
    }

    public function login(string $email, string $password): array
    {
        $user = $this->users->findByEmail($email);
        if (!$user || !password_verify($password, $user['password'])) {
            throw new Exception('Invalid credentials');
        }

        return [
            'user'  => $user,
            'token' => $this->generateToken($user)
        ];
    }

    /**
     * إنشاء توكن JWT حقيقي
     */
    public function generateToken(array $user): string
    {
        $issuedAt = time();
        $payload = [
            'iss'     => 'http://store.local',       // جهة الإصدار
            'aud'     => 'http://store.local',       // الجمهور المستهدف
            'iat'     => $issuedAt,                  // وقت الإصدار
            'exp'     => $issuedAt + $this->expiry,  // وقت الانتهاء
            'user_id' => $user['id'],
            'email'   => $user['email'],
        ];

        return JWT::encode($payload, $this->secretKey, 'HS256');
    }

    /**
     * التحقق من صحة التوكن واستخراج البيانات
     */
    public function validateToken(string $token): ?array
    {
        try {
            $decoded = JWT::decode($token, new Key($this->secretKey, 'HS256'));
            return (array) $decoded;
        } catch (Exception $e) {
            // التوكن غير صالح أو منتهي
            return null;
        }
    }

    public function getUserById(int $userId): ?array
    {
        return $this->users->findById($userId);
    }
}