<?php

namespace App\Requests;

use App\Core\Request;
use App\Core\Response;

class RegisterRequest
{
    public static function validate(
        Request $request
    ): array {

        $data = $request->input();

        $required = [
            'first_name',
            'last_name',
            'email',
            'password'
        ];

        foreach ($required as $field) {

            if (
                !isset($data[$field])
                ||
                trim($data[$field]) === ''
            ) {

                Response::error(
                    "$field is required",
                    422
                );
            }
        }

        if (
            !filter_var(
                $data['email'],
                FILTER_VALIDATE_EMAIL
            )
        ) {

            Response::error(
                'Invalid email',
                422
            );
        }

        return $data;
    }
}