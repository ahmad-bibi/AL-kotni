<?php

namespace App\Requests;

use App\Core\Request;

class CheckoutRequest
{
    public static function validate(Request $request): array
    {

        $data = $request->input();
        return [
            'payment_method' => $data['payment_method'] ?? 'cod',
        ];
    }
}