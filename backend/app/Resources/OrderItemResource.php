<?php

namespace App\Resources;

use App\Core\Resource;

class OrderItemResource extends Resource
{
    public function __construct(
        private array $item
    ) {}

    public function toArray(): array
    {
        return [
            'product_variant_id'   => (int) $this->item['product_variant_id'],
            'product_name' => $this->item['product_name'],
            'color_name'   => $this->item['color_name'],
            'size_name'    => $this->item['size_name'],
            'price'        => (float) $this->item['price'],
            'quantity'     => (int) $this->item['quantity'],
            'subtotal'     => (float) $this->item['subtotal'],
        ];
    }
}