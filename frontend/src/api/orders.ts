import api from "./axios";
import type { OrdersResponse, OrderDetailResponse } from "../types";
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