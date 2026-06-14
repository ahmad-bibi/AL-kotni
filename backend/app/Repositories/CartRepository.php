<?php

namespace App\Repositories;

use App\Core\BaseRepository;
use App\Models\Cart;
use PDO;

class CartRepository extends BaseRepository
{

    public function findByUserId(int $userId): ?Cart
    {
        $sql = "
            SELECT *
            FROM carts
            WHERE user_id = :user_id
            LIMIT 1
        ";

        $stmt = $this->db->prepare($sql);

        $stmt->execute([
            'user_id' => $userId
        ]);

        $cart = $stmt->fetch(PDO::FETCH_ASSOC);

        return $cart
            ? Cart::fromArray($cart)
            : null;
    }

    public function create(int $userId): Cart
    {
        $sql = "
            INSERT INTO carts(user_id)
            VALUES(:user_id)
        ";

        $stmt = $this->db->prepare($sql);

        $stmt->execute([
            'user_id' => $userId
        ]);

        $id = (int) $this->db->lastInsertId();

        return new Cart(
            id: $id,
            userId: $userId
        );
    }

    public function findOrCreate(int $userId): Cart
    {
        $cart = $this->findByUserId($userId);

        if ($cart) {
            return $cart;
        }

        return $this->create($userId);
    }


}