<?php

namespace App\Controllers;

use App\Core\BaseController;
use App\Services\ProductService;
use App\Requests\ProductRequest;
use App\Resources\ProductResource;
use App\Resources\ProductVariantResource;



use App\Models\Product;
use App\Models\ProductVariant;

use App\Core\Request;

class ProductController extends BaseController
{
    private ProductService $service;
    private ProductRequest $request;

    public function __construct()
    {
        $this->service = new ProductService();
        $this->request = new ProductRequest();
    }



    public function index(Request $request): void
    {
        $filters =
            $this->request->filters();

        $result =
            $this->service->paginate($filters);

        // تحويل كل منتج إلى ProductResource
        $result['items'] = array_map(
            fn($row) => (new ProductResource(Product::fromArray($row)))->toArray(),
            $result['items']
        );

        $this->success($result);
    }

    //get api /products/{id}
    public function show(Request $request, int $id): void
    {
        $data = $this->service->find($id);
        if (!$data) {
            $this->error('Product not found', 404);
            return;
        }

        $productModel = Product::fromArray($data);
        $productResource = new ProductResource($productModel);

        // المتغيرات (كل variant مع اللون والمقاس الخاصين به)
        $variantsResources = [];
        foreach ($data['variants'] as $v) {
            $variantModel = ProductVariant::fromArray($v);

            $variantsResources[] =
                new ProductVariantResource($variantModel);
        }

        $this->success([
            'product'  => $productResource->toArray(),
            'variants' => array_map(fn($r) => $r->toArray(), $variantsResources),
        ]);
    }
}
