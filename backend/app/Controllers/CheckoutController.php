<?php

namespace App\Controllers;

use App\Core\BaseController;
use App\Core\Request;
use App\Services\CheckoutService;
use App\Repositories\CartRepository;
use App\Repositories\CartItemRepository;
use App\Repositories\ProductVariantRepository;
use App\Repositories\OrderRepository;
use App\Requests\CheckoutRequest;

class CheckoutController extends BaseController
{
    private CheckoutService $checkoutService;

    public function __construct()
    {
        $this->checkoutService = new CheckoutService(
            new CartRepository(),
            new CartItemRepository(),
            new ProductVariantRepository(),
            new OrderRepository()
        );
    }

    public function checkout(Request $request): void
    {
        
        $data = CheckoutRequest::validate($request);

        try {
            $orderId = $this->checkoutService->checkout(
                userId: $this->userId(),
                paymentMethod: $data['payment_method']
            );
            $this->success(['order_id' => $orderId], 'Order created successfully', 201);
        } catch (\RuntimeException $e) {
            $this->error($e->getMessage(), 400);
        } catch (\App\Exceptions\InsufficientStockException $e) {
            $this->error('Not enough stock', 400);
        } catch (\Exception $e) {
            $this->error('Checkout failed: ' . $e->getMessage(), 500);
        }
    }
}