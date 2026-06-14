<?php

namespace App\Requests\Cart;

use App\Core\Request;
use App\Core\Response;

class UpdateCartItemRequest extends Request
{
    public static function validate(Request $request): array
    {
        $data = $request->input();

        if (!isset($data['quantity']) || trim((string)$data['quantity']) === '') {
            Response::error('Quantity is required', 422);
        }

        if (!is_numeric($data['quantity']) || (int)$data['quantity'] < 1) {
            Response::error('Quantity must be a positive integer', 422);
        }

        return [
            'quantity' => (int) $data['quantity'],
        ];
    }
}