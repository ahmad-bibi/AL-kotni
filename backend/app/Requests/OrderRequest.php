<?php

namespace App\Requests;

use App\Core\Request;
use App\Core\Response;

class OrderRequest
{
    /**
     * التحقق من أن معرّف الطلب صالح (يستخدم في show)
     */
    public static function validateId(int $id): void
    {
        if ($id < 1) {
            Response::error('Invalid order ID', 422);
        }
    }


    public static function filters(Request $request): array
    {
        return [
            'page'   => max(1, (int)($request->query('page') ?? 1)),
            'limit'  => max(1, min((int)($request->query('limit') ?? 10), 50)),
            'status' => $request->query('status'), // pending, processing, completed, cancelled
        ];
    }
}