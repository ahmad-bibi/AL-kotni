<?php

namespace App\Models;

use App\Core\Model;


class Cart extends Model
{
    public function __construct(
        public readonly int $id,
        public readonly int $userId
    ) {}

    public static function fromArray(array $data): self
    {
        return new self(
            id: (int)$data['id'],
            userId: (int)$data['user_id']
        );
    }
}