<?php

namespace App\Controllers;

use App\Core\BaseController;
use App\Core\Request;
use App\Services\CartService;
use App\Requests\Cart\AddToCartRequest;
use App\Requests\Cart\UpdateCartItemRequest;
use App\Resources\CartResource;
use App\Exceptions\ProductVariantNotFoundException;
use App\Exceptions\InsufficientStockException;
use App\Exceptions\CartItemNotFoundException;

class CartController extends BaseController
{
    private CartService $cartService;

    public function __construct()
    {
        $this->cartService = new CartService(
            new \App\Repositories\CartRepository(),
            new \App\Repositories\CartItemRepository(),
            new \App\Repositories\ProductVariantRepository()
        );
    }

    /**
     * GET /api/cart
     */
    public function index(Request $request): void
    {
        $userId = $this->userId();

        $items = $this->cartService->getCart($this->userId());

        $cartResource = new CartResource($items);

        $this->success($cartResource->toArray(), 'Cart retrieved');
    }

    /**
     * POST /api/cart/items
     */
    public function store(Request $request): void
    {
        try {
            $data = AddToCartRequest::validate($request);

            $this->cartService->addItem(
                userId: $this->userId(),
                productId: $data['product_id'],
                colorId: $data['color_id'],
                sizeId: $data['size_id'],
                quantity: $data['quantity']
            );

            $this->success([], 'Item added to cart', 201);
        } catch (ProductVariantNotFoundException $e) {
            $this->error('Product variant not found', 404);
        } catch (InsufficientStockException $e) {
            $this->error('Not enough stock available', 400);
        }
    }

    /**
     * PUT /api/cart/items/{id}
     */
    public function update(Request $request, int $id): void
    {
        try {
            $data = UpdateCartItemRequest::validate($request);

            $this->cartService->updateItem(
                userId: $this->userId(),
                itemId: $id,
                quantity: $data['quantity']
            );

            $this->success([], 'Cart item updated');
        } catch (CartItemNotFoundException $e) {
            $this->error('Cart item not found', 404);
        } catch (InsufficientStockException $e) {
            $this->error('Not enough stock available', 400);
        }
    }

    /**
     * DELETE /api/cart/items/{id}
     */
    public function destroyItem(Request $request, int $id): void
    {
        try {
            $this->cartService->removeItem(
                userId: $this->userId(),
                itemId: $id
            );

            $this->success([], 'Item removed');
        } catch (CartItemNotFoundException $e) {
            $this->error('Cart item not found', 404);
        }
    }

    /**
     * DELETE /api/cart
     */
    public function clear(Request $request): void
    {
        $this->cartService->clearCart($this->userId());

        $this->success([], 'Cart cleared');
    }
}
