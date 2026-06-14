<?php

namespace App\Models;

use App\Core\Model;

class CartItem extends Model
{
    public function __construct(
        public readonly int $id,
        public readonly int $cartId,
        public readonly int $productVariantId,
        public readonly int $quantity
    ) {}

    public static function fromArray(array $data): self
    {
        return new self(
            id: (int)$data['id'],
            cartId: (int)$data['cart_id'],
            productVariantId: (int)$data['product_variant_id'],
            quantity: (int)$data['quantity']
        );
    }
}