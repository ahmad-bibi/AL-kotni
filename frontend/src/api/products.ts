import api from "./axios";

interface ProductsResponse {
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
    meta?: {  
    total: number;
  };
}

interface ProductDetailResponse {
  success: boolean;
  data: {
    product: Product;
    variants: ProductVariant[];
  };
}
interface ProductsResponse {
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
  meta?: {
    total: number;
  };
}

export interface Product {
  id: number;
  name: string;
  price: number;
  image_path: string;
  description: string;
  is_active: boolean;
  sku: string | null;
  category: {
    id: number;
    name: string;
  };
}

export interface ProductVariant {
  id: number;
  product_id: number;
  color: {
    id: number;
    name: string;
  };
  size: {
    id: number;
    name: string;
    group: string;
  };
  stock: number;
}


export const productApi = {
  getProducts: async (params?: any) => {
    const response = await api.get("/products", { params });
    if (response.data?.data?.items) {
      response.data.data.items = response.data.data.items.map(adaptProduct);
    }
    return response.data;
  },

  getProductById: async (id: number) => {
    const response = await api.get(`/products/${id}`);
    if (response.data?.data?.product) {
      response.data.data.product = adaptProduct(response.data.data.product);
    }
    return response.data;
  },
};

/**
 * تحويل بيانات المنتج من صيغة API إلى صيغة الواجهة
 */
export function adaptProduct(raw: any): Product {
  return {
    ...raw,
    images: raw.image_path ? [raw.image_path] : [],
    category_name: raw.category?.name || '',
    original_price: raw.original_price || undefined,
    rating: raw.rating || 0,
    review_count: raw.review_count || 0,
  };
}
