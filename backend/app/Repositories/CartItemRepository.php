<?php

namespace App\Repositories;

use App\Core\BaseRepository;
use App\Models\CartItem;
use App\Models\CartItemDetails;
use PDO;

class CartItemRepository extends BaseRepository
{

    public function findByCartId(int $cartId): array
    {
        $sql = "
            SELECT *
            FROM cart_items
            WHERE cart_id = :cart_id
            ORDER BY id DESC
        ";

        $stmt = $this->db->prepare($sql);

        $stmt->execute([
            'cart_id' => $cartId
        ]);

        $items = [];

        while ($row = $stmt->fetch(PDO::FETCH_ASSOC)) {
            $items[] = CartItem::fromArray($row);
        }

        return $items;
    }

    public function findById(int $id): ?CartItem
    {
        $sql = "
            SELECT *
            FROM cart_items
            WHERE id = :id
            LIMIT 1
        ";

        $stmt = $this->db->prepare($sql);

        $stmt->execute([
            'id' => $id
        ]);

        $item = $stmt->fetch(PDO::FETCH_ASSOC);

        return $item
            ? CartItem::fromArray($item)
            : null;
    }

    public function findByCartAndVariant(
        int $cartId,
        int $variantId
    ): ?CartItem {
        $sql = "
            SELECT *
            FROM cart_items
            WHERE cart_id = :cart_id
            AND product_variant_id = :variant_id
            LIMIT 1
        ";

        $stmt = $this->db->prepare($sql);

        $stmt->execute([
            'cart_id' => $cartId,
            'variant_id' => $variantId
        ]);

        $item = $stmt->fetch(PDO::FETCH_ASSOC);

        return $item
            ? CartItem::fromArray($item)
            : null;
    }

    public function findByIdAndUser(int $itemId, int $userId): ?CartItem
    {
        $sql = "
            SELECT 
                ci.id,
                ci.cart_id,
                ci.product_variant_id,
                ci.quantity,
                pv.stock
            FROM cart_items ci
            INNER JOIN carts c 
                ON c.id = ci.cart_id 
                AND c.user_id = :user_id       
            INNER JOIN product_variants pv 
                ON pv.id = ci.product_variant_id
            WHERE ci.id = :item_id
            LIMIT 1
        ";

        $stmt = $this->db->prepare($sql);

        $stmt->execute([
            'item_id' => $itemId,
            'user_id' => $userId,
        ]);

        $item = $stmt->fetch(PDO::FETCH_ASSOC);

        return $item
            ? CartItem::fromArray($item)
            : null;
    }

    //ret
    public function belongsToUser(int $itemId, int $userId): bool
    {
        $sql = "
            SELECT COUNT(*)
            FROM cart_items ci
            INNER JOIN carts c 
                ON c.id = ci.cart_id 
                AND c.user_id = :user_id
            WHERE ci.id = :item_id
        ";

        $stmt = $this->db->prepare($sql);

        $stmt->execute([
            'item_id' => $itemId,
            'user_id' => $userId,
        ]);

        return (int) $stmt->fetchColumn() > 0;
    }



    public function create(
        int $cartId,
        int $variantId,
        int $quantity
    ): CartItem {
        $sql = "
            INSERT INTO cart_items(
                cart_id,
                product_variant_id,
                quantity
            )
            VALUES(
                :cart_id,
                :variant_id,
                :quantity
            )
        ";

        $stmt = $this->db->prepare($sql);

        $stmt->execute([
            'cart_id' => $cartId,
            'variant_id' => $variantId,
            'quantity' => $quantity
        ]);

        $id = (int) $this->db->lastInsertId();

        return new CartItem(
            id: $id,
            cartId: $cartId,
            productVariantId: $variantId,
            quantity: $quantity
        );
    }

    public function updateQuantity(
        int $id,
        int $quantity
    ): bool {
        $sql = "
            UPDATE cart_items
            SET quantity = :quantity
            WHERE id = :id
        ";

        $stmt = $this->db->prepare($sql);

        return $stmt->execute([
            'quantity' => $quantity,
            'id' => $id
        ]);
    }

    public function delete(int $id): bool
    {
        $sql = "
            DELETE FROM cart_items
            WHERE id = :id
        ";

        $stmt = $this->db->prepare($sql);

        return $stmt->execute([
            'id' => $id
        ]);
    }

    public function clear(int $cartId): bool
    {
        $sql = "
            DELETE FROM cart_items
            WHERE cart_id = :cart_id
        ";

        $stmt = $this->db->prepare($sql);

        return $stmt->execute([
            'cart_id' => $cartId
        ]);
    }
    public function getCartDetails(int $cartId): array
    {
        $sql = "
        SELECT
            ci.id,
            ci.quantity,

            p.id AS product_id,
            p.name AS product_name,
            p.price,
            p.image_path,

            c.id AS color_id,
            c.name AS color_name,

            s.id AS size_id,
            s.name AS size_name,

            pv.stock,
            pv.id As product_variant_id

        FROM cart_items ci

        INNER JOIN product_variants pv
            ON ci.product_variant_id = pv.id

        INNER JOIN products p
            ON pv.product_id = p.id

        INNER JOIN colors c
            ON pv.color_id = c.id

        INNER JOIN sizes s
            ON pv.size_id = s.id

        WHERE ci.cart_id = :cart_id

        ORDER BY ci.id DESC
    ";

        $stmt = $this->db->prepare($sql);

        $stmt->execute([
            'cart_id' => $cartId
        ]);

        $items = [];

        while ($row = $stmt->fetch(PDO::FETCH_ASSOC)) {

            $items[] = new CartItemDetails(
                id: (int)$row['id'],
                quantity: (int)$row['quantity'],

                productId: (int)$row['product_id'],
                productName: $row['product_name'],
                price: (float)$row['price'],
                imagePath: $row['image_path'] ?? '',

                colorId: (int)$row['color_id'],
                colorName: $row['color_name'],

                sizeId: (int)$row['size_id'],
                sizeName: $row['size_name'],

                stockQuantity: (int)$row['quantity'] , 
                productVariantId : (int)$row['product_variant_id'] , 

            );
        }

        return $items;
    }



}
