<?php

namespace App\Controllers;

use App\Core\BaseController;
use App\Core\Request;
use App\Services\OrderService;
use App\Repositories\OrderRepository;
use App\Resources\OrderResource;
use App\Requests\OrderRequest;
use App\Exceptions\UnauthorizedException;
use App\Exceptions\OrderNotFoundException;

class OrderController extends BaseController
{
    private OrderService $orderService;

    public function __construct()
    {
        $this->orderService = new OrderService(new OrderRepository());
    }

public function index(Request $request): void
{
    $filters = OrderRequest::filters($request);

    $result = $this->orderService->getUserOrders(
        userId: $this->userId(),
        page: $filters['page'],
        limit: $filters['limit'],
        status: $filters['status']
    );

    // تحويل العناصر مع إضافة ملخص سريع لكل طلب
    $result['items'] = array_map(
        fn($order) => [
            'id'             => (int) $order['id'],
            'total_amount'   => (float) $order['total_amount'],
            'status'         => $order['status'],
            'payment_method' => $order['payment_method'],
            'created_at'     => $order['created_at'],
        ],
        $result['items']
    );

    $this->success($result, 'Orders retrieved');
}

    public function show(Request $request, int $id): void
    {
        OrderRequest::validateId($id);

        try {
            $result = $this->orderService->getOrderWithItems($id, $this->userId());

            $this->success([
                'order' => (new OrderResource($result['order']))->toArray(),
                'items'   => $result['items'], 
                "summary"  => $result['summary']
            ], 'Order details retrieved');
        } catch (OrderNotFoundException $e) {
            $this->error('Order not found', 404);
        } catch (UnauthorizedException $e) {
            $this->error('Unauthorized', 403);
        }
    }
}