export interface Category {
  id: number;
  name: string;
}

export interface Product {
  id: number;
  name: string;
  price: number;
  image_path: string;
  image_url: string;
  description: string;
  is_active: boolean;
  sku: string | null;
  category: Category;
}

export interface ProductVariant {
  id: number;
  product_id: number;
  color: {
    id: number;
    name: string;
    hex: string;
  };
  size: {
    id: number;
    name: string;
    group: string;
  };
  stock: number;
}

export interface ProductFilters {
  page?: number;
  limit?: number;
  search?: string;
  category_id?: number;
  color_id?: number;
  size_id?: number;
}

export interface ProductsResponse {
  success: boolean;
  data: {
    items: Product[];
    pagination: {
      page: number;
      limit: number;
      total: number;
      pages: number;
    };
  };
}

export interface ProductDetailResponse {
  success: boolean;
  data: {
    product: Product;
    variants: ProductVariant[];
  };
}
