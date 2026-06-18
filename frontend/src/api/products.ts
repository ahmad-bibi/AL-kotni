import api from "./axios";
import type { 
  ProductsResponse,
   ProductFilters,
   ProductDetailResponse
} from "../types"; 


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