export interface CartItem {
  item: {
    id: number;
    quantity: number;
    subtotal: number;
    product: {
      id: number;
      name: string;
      price: number;
      image_path: string;
      image_url?: string;
    };
    color: {
      id: number;
      name: string;
      hex?: string;
    };
    size: {
      id: number;
      name: string;
    };
  };
  onUpdateQuantity: (itemId: number, quantity: number) => void;
  onRemove: (itemId: number) => void;
  isLoading?: boolean;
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