<?php

namespace App\Services;

use App\Repositories\CartRepository;
use App\Repositories\CartItemRepository;
use App\Repositories\ProductVariantRepository;
use App\Exceptions\ProductVariantNotFoundException;
use App\Exceptions\InsufficientStockException;
use App\Exceptions\CartItemNotFoundException;

class CartService
{
    public function __construct(
        private CartRepository $cartRepository,
        private CartItemRepository $cartItemRepository,
        private ProductVariantRepository $variantRepository
    ) {}

    /**
     * إضافة عنصر للسلة
     */
    public function addItem(
        int $userId,
        int $productId,
        int $colorId,
        int $sizeId,
        int $quantity
    ): void {
        $variant = $this->variantRepository->findByProductColorSize(
            $productId,
            $colorId,
            $sizeId
        );

        if (!$variant) {
            throw new ProductVariantNotFoundException();
        }

        $cart = $this->cartRepository->findOrCreate($userId);

        $existingItem = $this->cartItemRepository->findByCartAndVariant(
            $cart->id,
            $variant->id
        );

        $totalQuantity = $quantity;
        if ($existingItem) {
            $totalQuantity += $existingItem->quantity;
        }

        if ($totalQuantity > $variant->stockQuantity) {
            throw new InsufficientStockException();
        }

        if ($existingItem) {
            $this->cartItemRepository->updateQuantity(
                $existingItem->id,
                $totalQuantity
            );
            return;
        }

        $this->cartItemRepository->create(
            $cart->id,
            $variant->id,
            $quantity
        );
    }

    /**
     * جلب محتويات السلة
     */
    public function getCart(int $userId): array
    {
        $cart = $this->cartRepository->findByUserId($userId);

        if (!$cart) {
            return [];
        }

        return $this->cartItemRepository->getCartDetails($cart->id);
    }

    /**
     * تحديث كمية عنصر
     */
public function updateItem(int $userId, int $itemId, int $quantity): void
{
    // التحقق من ملكية العنصر مع جلب المخزون
    $item = $this->cartItemRepository->findByIdAndUser($itemId, $userId);

    $variant = $this->variantRepository
        ->findById($item->productVariantId);

    if (!$item) {
        throw new CartItemNotFoundException();
    }

    // التحقق من المخزون
    if ($quantity > $variant->stockQuantity) {
        throw new InsufficientStockException();
    }

    $this->cartItemRepository->updateQuantity($itemId, $quantity);
}

public function removeItem(int $userId, int $itemId): void
{
    // التحقق من ملكية العنصر
    if (!$this->cartItemRepository->belongsToUser($itemId, $userId)) {
        throw new CartItemNotFoundException();
    }

    $this->cartItemRepository->delete($itemId);
}

    /**
     * تفريغ السلة
     */
    public function clearCart(int $userId): void
    {
        $cart = $this->cartRepository->findByUserId($userId);

        if (!$cart) {
            return;
        }

        $this->cartItemRepository->clear($cart->id);
    }
}