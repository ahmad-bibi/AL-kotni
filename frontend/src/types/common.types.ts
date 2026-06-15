export interface CheckoutResponse {
  success: boolean;
  message: string;
  data: {
    order_id: number;
  };
}

// ─── Common ─────────────────────────────────
export interface PaginatedResponse<T> {
  data: T[];
  meta: {
    current_page: number;
    per_page: number;
    total: number;
    last_page: number;
  };
}

export interface ApiState<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
}