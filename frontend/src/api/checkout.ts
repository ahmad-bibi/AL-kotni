import api from "./axios";

export interface CheckoutResponse {
  success: boolean;
  message: string;
  data: {
    order_id: number;
  };
}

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