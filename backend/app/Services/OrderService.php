<?php
namespace App\Services;

use App\Repositories\OrderRepository;
use App\Exceptions\OrderNotFoundException;
use App\Exceptions\UnauthorizedException;
use App\Resources\OrderItemResource;

class OrderService
{
    public function __construct(
        private OrderRepository $orderRepository
    ) {}

    public function getUserOrders(int $userId, int $page = 1, int $limit = 10, ?string $status = null): array
    {
        $orders = $this->orderRepository->getUserOrders($userId, $page, $limit, $status);
        $total = $this->orderRepository->countUserOrders($userId, $status);

        return [
            'items'      => $orders,
            'pagination' => [
                'page'  => $page,
                'limit' => $limit,
                'total' => $total,
                'pages' => ceil($total / $limit),
            ],
        ];
    }

    public function getOrderWithItems(int $orderId, int $userId): array
    {
        $order = $this->orderRepository->findById($orderId);

        if (!$order) {
            throw new OrderNotFoundException();
        }

        if ($order['user_id'] !== $userId) {
            throw new UnauthorizedException();
        }

        $items = $this->orderRepository->getOrderItems($orderId);

            $formattedItems = array_map(
        fn($item) => (new OrderItemResource($item))->toArray(),
            $items
        );

        return [
            'order'   => $order,
            'items'   => $formattedItems,
            'summary' => [
                'items_count'  => count($formattedItems),
                'total_amount' => (float) $order['total_amount']
            ]
        ];
    }
}