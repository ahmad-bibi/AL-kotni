import api from "./axios";

import type { CartResponse } from "../types";

export const cartApi = {
  getCart: async () => {
    const response = await api.get<CartResponse>("/cart");
    return response.data;
  },

  addToCart: async (
    productId: number,
    colorId: number,
    sizeId: number,
    quantity: number
  ) => {
    const response = await api.post("/cart/items", {
      product_id: productId,
      color_id: colorId,
      size_id: sizeId,
      quantity: quantity,
    });
    return response.data;
  },

  updateItem: async (itemId: number, quantity: number) => {
    const response = await api.put(`/cart/items/${itemId}`, { quantity });
    return response.data;
  },

  removeItem: async (itemId: number) => {
    const response = await api.delete(`/cart/items/${itemId}`);
    return response.data;
  },

  clearCart: async () => {
    const response = await api.delete("/cart");
    return response.data;
  },
};