<?php

namespace App\Resources;
use App\Core\Resource;

class CartResource extends Resource
{
    public function __construct(
        private array $items
    ) {}

public function toArray(): array
{
    $data = [];
    $total = 0;

    foreach ($this->items as $item) {

        $resource = new CartItemDetailsResource(
            $item
        );

        $row = $resource->toArray();

        $data[] = $row;

        $total += $row['subtotal'];
    }

    return [

        'items' => $data,

        'total_items' => count($data),

        'total_price' => round($total, 2),
    ];
}
}