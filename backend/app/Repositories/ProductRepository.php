<?php

namespace App\Repositories;

use App\Core\BaseRepository;
use PDO;

class ProductRepository extends BaseRepository
{


    private function buildWhere(array $filters): array
    {
        $where = [];
        $params = [];

        if (!empty($filters['search'])) {
            $where[] = "p.name LIKE :search";
            $params['search'] = '%' . $filters['search'] . '%';
        }

        if (!empty($filters['category_id'])) {
            $where[] = "p.category_id = :category_id";
            $params['category_id'] = $filters['category_id'];
        }

        if (!empty($filters['color_id'])) {
            $where[] = "pv.color_id = :color_id";
            $params['color_id'] = $filters['color_id'];
        }

        if (!empty($filters['size_id'])) {
            $where[] = "pv.size_id = :size_id";
            $params['size_id'] = $filters['size_id'];
        }

        $whereClause = '';
        if (!empty($where)) {
            $whereClause = ' WHERE ' . implode(' AND ', $where);
        }

        return [
            'where_clause' => $whereClause,
            'params'       => $params,
        ];
    }

    public function paginate(array $filters, int $limit, int $offset): array
    {
        $whereData = $this->buildWhere($filters);
        $whereClause = $whereData['where_clause'];
        $params = $whereData['params'];

        $sql = "
        SELECT DISTINCT
            p.id,
            p.name,
            p.sku,
            p.description,
            p.price,
            p.image_path,
            p.is_active,
            c.id AS category_id,
            c.name AS category_name
        FROM products p
        INNER JOIN categories c ON c.id = p.category_id
        LEFT JOIN product_variants pv ON pv.product_id = p.id
        $whereClause
        ORDER BY p.id DESC
        LIMIT :limit
        OFFSET :offset
    ";

        $stmt = $this->db->prepare($sql);


        foreach ($params as $key => $value) {
            $stmt->bindValue(":$key", $value);
        }

        $stmt->bindValue(':limit', $limit, PDO::PARAM_INT);
        $stmt->bindValue(':offset', $offset, PDO::PARAM_INT);

        $stmt->execute();
        return $stmt->fetchAll();
    }


    public function count(array $filters): int
    {
        $whereData = $this->buildWhere($filters);
        $whereClause = $whereData['where_clause'];
        $params = $whereData['params'];

        $sql = "
        SELECT COUNT(DISTINCT p.id)
        FROM products p
        INNER JOIN categories c ON c.id = p.category_id
        LEFT JOIN product_variants pv ON pv.product_id = p.id
        $whereClause
    ";

        $stmt = $this->db->prepare($sql);
        foreach ($params as $key => $value) {
            $stmt->bindValue(":$key", $value);
        }

        $stmt->execute();
        return (int) $stmt->fetchColumn();
    }

    public function findWithVariants(int $id): ?array
    {
        $sql = "
    SELECT
        p.id AS product_id,
        p.name,
        p.sku,
        p.description,
        p.price,
        p.image_path,
        p.is_active,
        c.id AS category_id,
        c.name AS category_name,
        pv.id AS variant_id,
        pv.stock,
        colors.id AS color_id,
        colors.name AS color_name,
        sizes.id AS size_id,
        sizes.name AS size_name,
        sizes.group_name AS size_group_name
    FROM products p
    INNER JOIN categories c ON c.id = p.category_id
    LEFT JOIN product_variants pv ON pv.product_id = p.id
    LEFT JOIN colors ON colors.id = pv.color_id
    LEFT JOIN sizes ON sizes.id = pv.size_id
    WHERE p.id = :id
    ";

        $stmt = $this->db->prepare($sql);
        $stmt->execute(['id' => $id]);
        $rows = $stmt->fetchAll();

        if (empty($rows)) {
            return null;
        }

        $product = [
            'id'          => $rows[0]['product_id'],
            'name'        => $rows[0]['name'],
            'sku'         => $rows[0]['sku'],
            'description' => $rows[0]['description'],
            'price'       => $rows[0]['price'],
            'image_path'  => $rows[0]['image_path'],
            'is_active'   => $rows[0]['is_active'],
            'category_id'   => $rows[0]['category_id'],
            'category_name' => $rows[0]['category_name'],
            'variants'    => []
        ];



        $seenVariants = [];
        foreach ($rows as $row) {
            if (is_null($row['variant_id'])) {
                continue;
            }

            if (in_array($row['variant_id'], $seenVariants)) {
                continue;
            }
            $seenVariants[] = $row['variant_id'];

            $product['variants'][] = [
                'id' => $row['variant_id'],
                'product_id' => $row['product_id'],
                'stock' => $row['stock'],

                'color_id' => $row['color_id'],
                'color_name' => $row['color_name'],

                'size_id' => $row['size_id'],
                'size_name' => $row['size_name'],
                'size_group_name' => $row['size_group_name']
            ];
        }

        return $product;
    }
}
