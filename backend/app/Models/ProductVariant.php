<?php

namespace App\Models;

use App\Core\Model;


class ProductVariant extends Model
{
    public function __construct(
        public readonly int $id,
        public readonly int $productId,
        public readonly array $color,
        public readonly array $size,
        public readonly int $stockQuantity,
    ) {}

    public static function fromArray(array $data): self
    {
        return new self(
            id: (int) $data['id'],
            productId: (int) $data['product_id'],
            color: [
                'id' => (int) $data['color_id'],
                'name' => (string) $data['color_name']
            ],
            size: [
                'id' => (int) $data['size_id'],
                'name' => (string) $data['size_name'],
                'group_name' => (string) $data['size_group_name']
            ],
            stockQuantity: (int) $data['stock']
        );
    }
}
