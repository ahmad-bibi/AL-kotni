<?php

namespace App\Resources;

use App\Core\Resource;
use App\Models\CartItemDetails;

class CartItemDetailsResource extends Resource
{
    public function __construct(
        private CartItemDetails $item
    ) {}

    public function toArray(): array
    {
        return [

            'id' => $this->item->id,

            'quantity' => $this->item->quantity,

            'subtotal' => round(
                $this->item->price * $this->item->quantity,
                2
            ),

            'product' => [
                'id' => $this->item->productId,
                'name' => $this->item->productName,
                'price' => $this->item->price,
                'image_path' => $this->item->imagePath,
            ],

            'color' => [
                'id' => $this->item->colorId,
                'name' => $this->item->colorName,
            ],

            'size' => [
                'id' => $this->item->sizeId,
                'name' => $this->item->sizeName,
            ],

        ];
    }
}