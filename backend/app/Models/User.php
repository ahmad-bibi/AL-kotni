<?php

// namespace App\Models;
// use App\Core\Model;

// class User extends Model
// {
//     public function __construct(
//         public readonly int $id_user,
//         public readonly string $email,
//         public readonly string $firstname,
//         public readonly string $lastname,
//         public readonly string $password_hash,
//         public readonly string $role = 'customer'   // 'admin' أو 'customer'
//     ) {}
    
//     public static function fromArray(array $data): self
//     {
//         return new self(
//             id_user: (int) $data['id'],
//             firstname: (string) $data['first_name'],
//             lastname: (string) $data['last_name'],
//             email: (string) $data['email'],
//             password_hash: (string) $data['password'],   
//             role: (string) $data['role'] );             
//     }
// }