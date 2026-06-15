export interface CartItem {
  id: number;
  quantity: number;
  subtotal: number;
  product: {
    id: number;
    name: string;
    price: number;
    image_path: string;
  };
  color: {
    id: number;
    name: string;
  };
  size: {
    id: number;
    name: string;
  };
  stock_quantity: number;
}

export interface CartResponse {
  success: boolean;
  message?: string;
  data: {
    items: CartItem[];
    total_items: number;
    total_price: number;
  };
}