<?php

namespace App\Core;

use App\Exceptions\InsufficientStockException;
use App\Exceptions\ProductVariantNotFoundException;
use App\Exceptions\CartItemNotFoundException;

class ExceptionHandler
{
    public static function handle(\Throwable $e): void
    {
        http_response_code(500);

        $response = [
            'success' => false,
            'message' => 'Server Error'
        ];

        if ($e instanceof ProductVariantNotFoundException) {
            http_response_code(404);
            $response['message'] = 'Product variant not found';
        }

        if ($e instanceof CartItemNotFoundException) {
            http_response_code(404);
            $response['message'] = 'Cart item not found';
        }

        if ($e instanceof InsufficientStockException) {
            http_response_code(400);
            $response['message'] = 'Not enough stock available';
        }
        if ($e instanceof \App\Exceptions\OrderNotFoundException) {
            http_response_code(404);
            $response['message'] = 'Order not found';
        }
        if ($e instanceof \App\Exceptions\UnauthorizedException) {
            http_response_code(403);
            $response['message'] = 'Unauthorized';
        }

        echo json_encode($response);
        exit;
    }
}