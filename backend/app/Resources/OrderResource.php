<?php

namespace App\Resources;

use App\Core\Resource;

class OrderResource extends Resource
{
    public function __construct(
        private array $order
    ) {}

    public function toArray(): array
    {
        return [
            'id'             => (int) $this->order['id'],
            'total_amount'   => (float) $this->order['total_amount'],
            'status'   => ucfirst($this->order['status']),  
            'payment_method' => $this->order['payment_method'],
            'created_at'     => $this->order['created_at'],
        ];
    }
}