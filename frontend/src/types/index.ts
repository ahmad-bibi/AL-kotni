// TypeScript Interfaces — Data models for the entire app
// These define the contract between frontend and PHP REST API
// ============================================

// ─── User / Auth ────────────────────────────
export interface User {
  id: number;
  first_name: string;
  last_name: string;
  email: string;
  role: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  first_name: string;
  last_name: string;
  email: string;
  password: string;
}

export interface AuthResponse {
  success: boolean;
  message: string;
  data: {
    user: User;
    token: string;
  };
}

// ─── Product ────────────────────────────────
export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  image_path: string;           // ✅ بدل images[]
  is_active: boolean;
  sku: string | null;
  category: {                   // ✅ بدل category_id + category_name
    id: number;
    name: string;
  };
  // حقول للواجهة فقط (غير موجودة في API)
  original_price?: number;
  rating?: number;
  review_count?: number;
  images?: string[];            // سنحوله من image_path
  category_name?: string;       // سنحوله من category.name
}

export interface ProductVariant {
  id: number;
  product_id: number;
  color_id?: number;
  size_id?: number;
  color?: {
    id: number;
    name: string;
  };
  size?: {
    id: number;
    name: string;
    group?: string;
  };
  stock_quantity?: number;
  stock?: number;
  sku?: string;
}

export interface ProductWithVariants extends Product {
  variants: ProductVariant[];
}

// ─── Category ───────────────────────────────
export interface Category {
  id: number;
  name: string;
  slug: string;
  description?: string;
  image?: string;
  parent_id?: number;
}

// ─── Cart ───────────────────────────────────
export interface CartItem {
  id: number;
  variant_id: number;
  quantity: number;
  product_name: string;
  price: number;
  variant_details: {
    size: string;
    color: string;
    sku: string;
  };
  product_image?: string;
  product_id: number;
}

export interface Cart {
  items: CartItem[];
  total: number;
  item_count: number;
}

// ─── Order ──────────────────────────────────
export type OrderStatus = 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';

export interface OrderItem {
  id: number;
  product_id: number;
  product_name: string;
  variant_details: string;  // e.g., "Size: M, Color: Cream"
  quantity: number;
  unit_price: number;
  total: number;
  product_image?: string;
}

export interface Order {
  id: number;
  user_id: number;
  total: number;
  status: OrderStatus;
  shipping_address: string;
  payment_method: string;
  created_at: string;
  updated_at: string;
  items: OrderItem[];
}

// ─── Checkout ───────────────────────────────
export interface ShippingAddress {
  full_name: string;
  phone: string;
  address_line_1: string;
  address_line_2?: string;
  city: string;
  state: string;
  postal_code: string;
  country: string;
}

export interface CheckoutData {
  shipping_address: ShippingAddress;
  payment_method: 'cash_on_delivery' | 'credit_card' | 'paypal';
  notes?: string;
}

// ─── Testimonial ────────────────────────────
export interface Testimonial {
  id: number;
  name: string;
  role: string;
  avatar: string;
  rating: number;
  text: string;
}

// ─── Filter / Search ────────────────────────
export interface ProductFilters {
  category?: string;
  size?: string;
  color?: string;
  min_price?: number;
  max_price?: number;
  search?: string;
  sort?: 'price_asc' | 'price_desc' | 'newest' | 'popular';
  page?: number;
  per_page?: number;
}
// ─── Paginated Response ─────────────────────
export interface PaginatedResponse<T> {
  data: T[];
  meta: {
    current_page: number;
    per_page: number;
    total: number;
    last_page: number;
  };
}

// ─── API State ──────────────────────────────
export interface ApiState<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
}