<?php

namespace App\Requests;

use App\Core\Request;
use App\Core\Response;

class LoginRequest
{
    public static function validate(
        Request $request
    ): array {

        $data = $request->input();

        if (empty($data['email'])) {
            Response::error(
                'Email is required',
                422
            );
        }

        if (empty($data['password'])) {
            Response::error(
                'Password is required',
                422
            );
        }

        return $data;
    }
}
