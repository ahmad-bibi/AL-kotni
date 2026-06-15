import api from "./axios";
import type { CheckoutResponse } from "../types";

export const checkoutApi = {
  createOrder: async () => {
    const response =
      await api.post<CheckoutResponse>(
        "/checkout",
        {
          payment_method: "cod",
        }
      );

    return response.data;
  },
};