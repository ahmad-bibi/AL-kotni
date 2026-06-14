<?php

namespace App\Core;

class Request
{
    public function method(): string
    {
        return $_SERVER['REQUEST_METHOD'];
    }

    public function uri(): string
    {
        return parse_url(
            $_SERVER['REQUEST_URI'],
            PHP_URL_PATH
        );
    }

    public function input(?string $key = null)
    {
        $body = json_decode(
            file_get_contents('php://input'),
            true
        ) ?? [];

        if ($key === null) {
            return $body;
        }

        return $body[$key] ?? null;
    }

    public function query(?string $key = null)
    {
        if ($key === null) {
            return $_GET;
        }

        return $_GET[$key] ?? null;
    }

    public function session(string $key)
    {
        return $_SESSION[$key] ?? null;
    }
}