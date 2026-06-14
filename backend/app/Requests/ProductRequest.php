<?php

namespace App\Requests;

class ProductRequest
{
    public function filters(): array
    {
        return [

            'search' =>
                trim(
                    $_GET['search']
                    ?? ''
                ),

            'category_id' =>
                (int) (
                    $_GET['category_id']
                    ?? 0
                ),

            'color_id' =>
                (int) (
                    $_GET['color_id']
                    ?? 0
                ),

            'size_id' =>
                (int) (
                    $_GET['size_id']
                    ?? 0
                ),

            'page' =>
                max(
                    1,
                    (int) (
                        $_GET['page']
                        ?? 1
                    )
                ),

            'limit' =>
                max(
                    1,
                    min(
                        50,
                        (int) (
                            $_GET['limit']
                            ?? 10
                        )
                    )
                )
        ];
    }
}