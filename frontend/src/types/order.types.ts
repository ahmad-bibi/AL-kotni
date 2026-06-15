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

export interface OrdersResponse {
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

export interface OrderDetailResponse {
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
