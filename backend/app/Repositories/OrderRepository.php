<?php
namespace App\Repositories;

use App\Core\BaseRepository;
use PDO;

class OrderRepository extends BaseRepository
{
    public function getUserOrders(
        int $userId,
        int $page = 1,
        int $limit = 10,
        ?string $status = null
    ): array {
        $where = "WHERE user_id = :user_id";
        $params = ['user_id' => $userId];

        if ($status) {
            $where .= " AND status = :status";
            $params['status'] = $status;
        }

        $offset = ($page - 1) * $limit;
        $params['limit'] = $limit;
        $params['offset'] = $offset;

        $stmt = $this->db->prepare("
            SELECT * FROM orders
            $where
            ORDER BY id DESC
            LIMIT :limit OFFSET :offset
        ");

        $stmt->execute($params);

        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    public function findById(int $orderId): ?array
    {
        $stmt = $this->db->prepare("
            SELECT * FROM orders
            WHERE id = ?
            LIMIT 1
        ");
        $stmt->execute([$orderId]);
        $order = $stmt->fetch(PDO::FETCH_ASSOC);
        return $order ?: null;
    }

    public function getOrderItems(int $orderId): array
    {
        $stmt = $this->db->prepare("
            SELECT * FROM order_items
            WHERE order_id = ?
        ");
        $stmt->execute([$orderId]);
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    public function createOrder(
        int $userId,
        float $totalAmount,
        string $status = 'pending',
        string $paymentMethod = 'cod'
    ): int {
        $stmt = $this->db->prepare("
            INSERT INTO orders (user_id, total_amount, status, payment_method)
            VALUES (?, ?, ?, ?)
        ");
        $stmt->execute([$userId, $totalAmount, $status, $paymentMethod]);
        return (int)$this->db->lastInsertId();
    }

    public function createOrderItem(array $data): void
    {
        
        $stmt = $this->db->prepare("
            INSERT INTO order_items (order_id, product_variant_id, product_name, color_name, size_name, price, quantity, subtotal)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)
        ");
        $stmt->execute([
            $data['order_id'],
            $data['product_variant_id'],
            $data['product_name'],
            $data['color_name'],
            $data['size_name'],
            $data['price'],
            $data['quantity'],
            $data['subtotal']
        ]);
    }



    public function countUserOrders(int $userId, ?string $status = null): int
    {
        $where = "WHERE user_id = ?";
        $params = [$userId];

        if ($status) {
            $where .= " AND status = ?";
            $params[] = $status;
        }

        $stmt = $this->db->prepare("SELECT COUNT(*) FROM orders $where");
        $stmt->execute($params);

        return (int) $stmt->fetchColumn();
    }
}