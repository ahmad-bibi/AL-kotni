<?php

namespace App\Requests\Cart;

use App\Core\Request;
use App\Core\Response;

class AddToCartRequest
{
    public static function validate(Request $request): array
    {
        $data = $request->input();

        // التحقق من product_id
        if (!isset($data['product_id']) || trim((string)$data['product_id']) === '') {
            Response::error('Product ID is required', 422);
        }

        if (!is_numeric($data['product_id']) || (int)$data['product_id'] < 1) {
            Response::error('Product ID must be a positive integer', 422);
        }

        // التحقق من color_id
        if (!isset($data['color_id']) || trim((string)$data['color_id']) === '') {
            Response::error('Color ID is required', 422);
        }

        if (!is_numeric($data['color_id']) || (int)$data['color_id'] < 1) {
            Response::error('Color ID must be a positive integer', 422);
        }

        // التحقق من size_id
        if (!isset($data['size_id']) || trim((string)$data['size_id']) === '') {
            Response::error('Size ID is required', 422);
        }

        if (!is_numeric($data['size_id']) || (int)$data['size_id'] < 1) {
            Response::error('Size ID must be a positive integer', 422);
        }

        // التحقق من quantity
        if (!isset($data['quantity']) || trim((string)$data['quantity']) === '') {
            Response::error('Quantity is required', 422);
        }

        if (!is_numeric($data['quantity']) || (int)$data['quantity'] < 1) {
            Response::error('Quantity must be a positive integer', 422);
        }

        return [
            'product_id' => (int) $data['product_id'],
            'color_id'   => (int) $data['color_id'],
            'size_id'    => (int) $data['size_id'],
            'quantity'   => (int) $data['quantity'],
        ];
    }
}