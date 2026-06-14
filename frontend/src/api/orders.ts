import api from "./axios";

interface OrdersResponse {
  message: string;
  success: boolean;
  data: {
    items: Order[];
    pagination: {
      page: number;
      limit: number;
      total: number;
      pages: number;
    };
  };
}

interface OrderDetailResponse {
  success: boolean;
  data: {
    order: Order;
    items: OrderItem[];
    summary: {
      items_count: number;
      total_amount: number;
    };
  };
}

export interface Order {
  id: number;
  total_amount: number;
  status: string;
  payment_method: string;
  created_at: string;
}

export interface OrderItem {
  product_variant_id: number;
  product_name: string;
  color_name: string;
  size_name: string;
  price: number;
  quantity: number;
  subtotal: number;
}

export const orderApi = {
  getOrders: async (page = 1, limit = 10) => {
    const response = await api.get<OrdersResponse>(
      `/orders?page=${page}&limit=${limit}`
    );
    return response.data;
  },

  getOrderById: async (id: number) => {
    const response = await api.get<OrderDetailResponse>(`/orders/${id}`);
    return response.data;
  },

  checkout: async (paymentMethod = "cod") => {
    const response = await api.post("/checkout", {
      payment_method: paymentMethod,
    });
    return response.data;
  },
};