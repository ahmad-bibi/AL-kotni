<?php

namespace App\Repositories;


use App\Core\BaseRepository;


class UserRepository extends BaseRepository
{

    public function findByEmail(
        string $email
    ): ?array {

        $stmt = $this->db->prepare(
            "SELECT * FROM users
             WHERE email = ?"
        );

        $stmt->execute([$email]);

        $user = $stmt->fetch();

        return $user ?: null;
    }


    public function findById(int $id): ?array
    {
        $stmt = $this->db->prepare(
            "SELECT * FROM users
         WHERE id = ?"
        );

        $stmt->execute([$id]);

        $user = $stmt->fetch(\PDO::FETCH_ASSOC);

        return $user ?: null;
    }

    public function create(
        array $data
    ): int {

        $stmt = $this->db->prepare(
            "INSERT INTO users
            (
                first_name,
                last_name,
                email,
                password
            )
            VALUES
            (
                ?, ?, ?, ?
            )"
        );

        $stmt->execute([
            $data['first_name'],
            $data['last_name'],
            $data['email'],
            $data['password']
        ]);

        return (int)
        $this->db->lastInsertId();
    }
}
