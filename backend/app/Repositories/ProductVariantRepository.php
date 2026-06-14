<?php

namespace App\Repositories;

use App\Core\BaseRepository;
use App\Models\ProductVariant;
use PDO;

class ProductVariantRepository extends BaseRepository
{

public function findById(int $id): ?ProductVariant
{
    $sql = "
        SELECT 
            pv.*,
            c.name AS color_name,
            s.name AS size_name,
            s.group_name AS size_group_name
        FROM product_variants pv
        INNER JOIN colors c ON c.id = pv.color_id
        INNER JOIN sizes s ON s.id = pv.size_id
        WHERE pv.id = :id
        LIMIT 1
    ";

    $stmt = $this->db->prepare($sql);
    $stmt->execute(['id' => $id]);
    $variant = $stmt->fetch(PDO::FETCH_ASSOC);

    return $variant ? ProductVariant::fromArray($variant) : null;
}
    public function findAvailable(int $variantId, int $requestedQuantity): ?ProductVariant
    {
        $sql = "
            SELECT 
                pv.id,
                pv.product_id,
                pv.color_id,
                pv.size_id,
                pv.stock,
                c.name AS color_name,
                s.name AS size_name,
                s.group_name AS size_group_name
            FROM product_variants pv
            INNER JOIN products p ON p.id = pv.product_id AND p.is_active = 1
            INNER JOIN colors c ON c.id = pv.color_id
            INNER JOIN sizes s ON s.id = pv.size_id
            WHERE pv.id = :variant_id
              AND pv.stock >= :quantity
            LIMIT 1
        ";

        $stmt = $this->db->prepare($sql);
        $stmt->execute([
            'variant_id' => $variantId,
            'quantity'   => $requestedQuantity,
        ]);

        $row = $stmt->fetch(PDO::FETCH_ASSOC);

        return $row ? ProductVariant::fromArray($row) : null;
    }

    public function findByProductColorSize(
        int $productId,
        int $colorId,
        int $sizeId,
        
    ): ?ProductVariant {
        $sql = "
            SELECT 
                pv.id,
                pv.product_id,
                pv.color_id,
                pv.size_id,
                pv.stock,
                c.name AS color_name,
                s.name AS size_name,
                s.group_name AS size_group_name
            FROM product_variants pv
            INNER JOIN products p ON p.id = pv.product_id AND p.is_active = 1
            INNER JOIN colors c ON c.id = pv.color_id
            INNER JOIN sizes s ON s.id = pv.size_id
            WHERE pv.product_id = ?
              AND pv.color_id = ?
              AND pv.size_id = ?
            LIMIT 1
        ";

        $stmt = $this->db->prepare($sql);
        $stmt->execute([$productId, $colorId, $sizeId]);
        $row = $stmt->fetch(PDO::FETCH_ASSOC);

        return $row ? ProductVariant::fromArray($row) : null;
    }
    public function decreaseStock(int $variantId, int $quantity): void
    {
        $stmt = $this->db->prepare("UPDATE product_variants SET stock = stock - ? WHERE id = ?");
        $stmt->execute([$quantity, $variantId]);
    }
}