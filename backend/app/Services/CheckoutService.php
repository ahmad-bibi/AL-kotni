<?php

namespace App\Services;

use App\Repositories\CartRepository;
use App\Repositories\CartItemRepository;
use App\Repositories\ProductVariantRepository;
use App\Repositories\OrderRepository;
use App\Exceptions\InsufficientStockException;
use App\Core\Database;
use PDO;

class CheckoutService
{
    private PDO $db;

    public function __construct(
        private CartRepository $cartRepository,
        private CartItemRepository $cartItemRepository,
        private ProductVariantRepository $variantRepository,
        private OrderRepository $orderRepository
    ) {
        $this->db = Database::connect();
    }

    public function checkout(int $userId, string $paymentMethod = 'cod'): int
    {
        $cart = $this->cartRepository->findByUserId($userId);
        if (!$cart) {
            throw new \RuntimeException('Cart is empty');
        }

        $cartItems = $this->cartItemRepository->getCartDetails($cart->id);
        if (empty($cartItems)) {
            throw new \RuntimeException('Cart is empty');
        }

        $this->db->beginTransaction();
        try {
            // 1. التحقق من المخزون
            foreach ($cartItems as $item) {
                $variant = $this->variantRepository->findById($item->productVariantId);
                if (!$variant || $variant->stockQuantity < $item->quantity) {
                    throw new InsufficientStockException();
                }
            }

            // 2. حساب الإجمالي
            $total = 0;
            foreach ($cartItems as $item) {
                $total += $item->price * $item->quantity;
            }

            // 3. إنشاء الطلب
            $orderId = $this->orderRepository->createOrder(
                userId: $userId,
                totalAmount: $total,
                status: 'pending',
                paymentMethod: $paymentMethod
            );

            // 4. إنشاء عناصر الطلب (Snapshot)
            foreach ($cartItems as $item) {
                
                $this->orderRepository->createOrderItem([
                    'order_id'     => $orderId,
                    'product_variant_id'   => $item->productVariantId,
                    'product_name' => $item->productName,
                    'color_name'   => $item->colorName,
                    'size_name'    => $item->sizeName,
                    'price'        => $item->price,
                    'quantity'     => $item->quantity,
                    'subtotal'     => $item->price * $item->quantity,
                ]);
            }

            // 5. خصم المخزون
            foreach ($cartItems as $item) {
                $this->variantRepository->decreaseStock($item->productVariantId, $item->quantity);
            }

            // 6. تفريغ السلة
            $this->cartItemRepository->clear($cart->id);

            $this->db->commit();
            return $orderId;
        } catch (\Throwable $e) {
            $this->db->rollBack();
            throw $e;
        }
    }
}