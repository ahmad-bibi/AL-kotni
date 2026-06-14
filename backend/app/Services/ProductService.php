<?php

namespace App\Services;

use App\Repositories\ProductRepository;

class ProductService
{
    private ProductRepository $repository;

    public function __construct()
    {
        $this->repository =
            new ProductRepository();
    }

    /// Method to paginate products with validation and limits , and return total count for frontend pagination
    public function paginate(
        array $filters
    ): array {

        $page =
            max(1, $filters['page']);

        $limit =
            max(1, min($filters['limit'], 50));

        $offset =
            ($page - 1) * $limit;

        $items =
            $this->repository
            ->paginate(
                $filters,
                $limit,
                $offset
            );

        $total =
            $this->repository
            ->count($filters);

        return [
            'items' => $items,

            'pagination' => [
                'page' => $page,
                'limit' => $limit,
                'total' => $total,
                'pages' =>
                ceil(
                    $total / $limit
                )
            ]
        ];
    }


    /// Additional method to find a product by ID and return its details
    public function find(
        int $id
    ): ?array {

        return $this->repository
            ->findWithVariants($id);
    }
}
