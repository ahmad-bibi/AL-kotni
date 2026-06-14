<?php

use App\Controllers\AuthController;
use App\Controllers\CartController;
use App\Controllers\CheckoutController;
use App\Controllers\OrderController;
use App\Controllers\ProductController;
use App\Middlewares\AuthMiddleware;

//test
$router->get(
    '/test',
    function () {
        echo 'works';
    }
);
$router->get(
    '/ping',
    function () {
        \App\Core\Response::success([], 'pong');
    }
);



$router->post(
    '/api/auth/register',
    [AuthController::class, 'register']
);


$router->post(
    '/api/auth/login',
    [AuthController::class, 'login']
);

$router->post(
    '/api/auth/logout',
    [AuthController::class, 'logout']
);

$router->get(
    '/api/auth/me',
    [AuthController::class, 'me'],
    [AuthMiddleware::class]
);


$router->get(
    '/api/products',
    [ProductController::class, 'index']
);

$router->get(
    '/api/products/{id}',
    [ProductController::class, 'show']
);

// GET /api/cart
$router->get(
    '/api/cart',
    [CartController::class, 'index'],
    [AuthMiddleware::class]
);

// POST /api/cart/items
$router->post(
    '/api/cart/items',
    [CartController::class, 'store'],
    [AuthMiddleware::class]
);

// PUT /api/cart/items/{id}
$router->put(
    '/api/cart/items/{id}',
    [CartController::class, 'update'],
    [AuthMiddleware::class]
);

// DELETE /api/cart/items/{id}
$router->delete(
    '/api/cart/items/{id}',
    [CartController::class, 'destroyItem'],
    [AuthMiddleware::class]
);

// DELETE /api/cart
$router->delete(
    '/api/cart',
    [CartController::class, 'clear'],
    [AuthMiddleware::class]
);

$router->get(
    '/api/orders',
    [OrderController::class, 'index'],
    [AuthMiddleware::class]
);

$router->get(
    '/api/orders/{id}',
    [OrderController::class, 'show'],
    [AuthMiddleware::class]
);

$router->post(
    '/api/checkout',
    [CheckoutController::class, 'checkout'],
    [AuthMiddleware::class]
);
