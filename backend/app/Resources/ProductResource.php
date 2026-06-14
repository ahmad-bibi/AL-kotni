<?php

namespace App\Resources;

use App\Models\Product;
use App\Core\Resource;

class ProductResource extends Resource
{
    public function __construct(
        private Product $product
    ) {}

    public function toArray(): array
    {
        return [
            'id' => $this->product->id,
            'name' => $this->product->name,
            'sku' => $this->product->sku,
            'price' => $this->product->price,
            'image_path' => $this->product->imagePath,
            'description' => $this->product->description,
            'is_active' => $this->product->isActive,
            'category'  => [
                'id' => $this->product->category['id'],
                'name' => $this->product->category['name']
            ]
        ];
    }
}
