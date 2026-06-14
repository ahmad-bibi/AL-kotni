<?php

namespace App\Models;

class CartItemDetails
{
    public function __construct(
        public readonly int $id,
        public readonly int $quantity,
        public readonly int $productId,
        public readonly string $productName,
        public readonly float $price,
        public readonly ?string $imagePath,
        public readonly int $colorId,
        public readonly string $colorName,
        public readonly int $sizeId,
        public readonly string $sizeName,
        public readonly int $stockQuantity,
        public readonly int $productVariantId,
    ) {}
}