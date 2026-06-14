<?php

namespace App\Resources;

use App\Models\ProductVariant;

use App\Core\Resource;


class ProductVariantResource extends Resource
{
    public function __construct(
        private ProductVariant $variant,
    ) {}

    public function toArray(): array
    {
        return [
            'id' => $this->variant->id,
            'product_id' => $this->variant->productId,
            'color' => [
                'id'   => $this->variant->color['id'],
                'name' => $this->variant->color['name']
            ],
            'size' => [
                'id'   => $this->variant->size['id'],
                'name' => $this->variant->size['name'],
                'group' => $this->variant->size['group_name']
            ],
            'stock' => $this->variant->stockQuantity
        ];
    }
}
