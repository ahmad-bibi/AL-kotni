import api from "./axios";
import type {  
  ProductsResponse, 
} from "../types"; 


interface ProductDetailResponse {
  success: boolean;
  data: {
    product: Product;
    variants: ProductVariant[];
  };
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
  category: {
    id: number;
    name: string;
  };
}

export interface ProductVariant {
  id: number;
  product_id: number;
  color: {
    hex: string;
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

export interface ProductFilters {
  page?: number;
  limit?: number;
  search?: string;
  category_id?: number;
  color_id?: number;
  size_id?: number;
}

export const productApi = {
  getProducts: async (filters: ProductFilters = {}) => {
    const params: any = {
      page: filters.page || 1,
      limit: filters.limit || 12,
    };
    
    if (filters.search) params.search = filters.search;
    if (filters.category_id) params.category_id = filters.category_id;
    if (filters.color_id) params.color_id = filters.color_id;
    if (filters.size_id) params.size_id = filters.size_id;

    const response = await api.get<ProductsResponse>("/products", { params });
    return response.data;
  },

  getProductById: async (id: number) => {
    const response = await api.get<ProductDetailResponse>(`/products/${id}`);
    return response.data;
  },
};