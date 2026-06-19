<?php

namespace App\Models;

use App\Core\Model;



class Product extends Model
{
    public function __construct(

        public readonly int $id,
        public readonly string $name,
        public readonly string $sku,
        public readonly float $price,
        public readonly string $imagePath,
        public readonly array $category,
        public readonly ?string $description = null,
        public readonly ?bool $isActive = true ?? ''
    ) {}

    public static function fromArray(array $data): self
    {
        return new self(
            id: (int) $data['id'],
            name: (string) $data['name'],
            sku: (string) $data['sku'],
            description: $data['description'] ?? null,
            price: (float) $data['price'],
            imagePath: (string) ($data['image_path'] ?? ''),
            isActive: isset($data['is_active']) ? (bool) $data['is_active'] : true,
            category: [
                'id' => (int) $data['category_id'],
                'name' => (string) $data['category_name']
            ]
        );
    }
}
