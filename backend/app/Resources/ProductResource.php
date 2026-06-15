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
        $appUrl = rtrim($_ENV['APP_URL'] ?? 'http://store.local', '/');
        $imagePath = $this->product->imagePath;

        if (strpos($imagePath, 'C:\\') !== false) {
            $imagePath = basename($imagePath);
        }
        $imagePath = ltrim($imagePath, '/');

        return [
            'id' => $this->product->id,
            'name' => $this->product->name,
            'sku' => $this->product->sku,
            'price' => $this->product->price,
            'image_path' => $this->product->imagePath,
            'image_url' => !empty($imagePath)
                ? $appUrl . '/' . $imagePath
                : null,
            'description' => $this->product->description,
            'is_active' => $this->product->isActive,
            'category'  => [
                'id' => $this->product->category['id'],
                'name' => $this->product->category['name']
            ]
        ];
    }
}
