// ============================================
// Cart Context — Global cart state management
// ============================================

import { createContext, useContext, useState, useCallback, useEffect, ReactNode } from 'react';
import { cartApi } from '../api/cart';
import { useAuth } from './AuthContext';

// ✅ تعريف CartItem مطابق للـ API
export interface CartItem {
  id: number;
  quantity: number;
  subtotal: number;
  product: {
    id: number;
    name: string;
    price: number;
    image_path: string;
    // ✅ image_url اختياري (قد يأتي من API أو نضيفه يدوياً)
    image_url?: string;
  };
  color: {
    id: number;
    name: string;
    // ✅ hex اختياري (قد يأتي من API أو نضيفه يدوياً)
    hex?: string;
  };
  size: {
    id: number;
    name: string;
  };
  stock_quantity: number;
}

// ✅ واجهة الـ Context
interface CartContextType {
  items: CartItem[];
  totalItems: number;
  totalPrice: number;
  isLoading: boolean;
  error: string | null;
  addToCart: (productId: number, colorId: number, sizeId: number, quantity: number) => Promise<void>;
  updateQuantity: (itemId: number, quantity: number) => Promise<void>;
  removeItem: (itemId: number) => Promise<void>;
  clearCart: () => Promise<void>;
  refreshCart: () => Promise<void>;
}

export const CartContext = createContext<CartContextType | undefined>(undefined);

// ✅ دالة مساعدة لإضافة image_url و hex
const enhanceCartItem = (item: any): CartItem => {
  // خريطة الألوان الافتراضية
  const colorHexMap: Record<string, string> = {
    'White': '#FFFFFF',
    'Black': '#000000',
    'Red': '#FF0000',
    'Blue': '#0000FF',
    'Green': '#00FF00',
    'Yellow': '#FFFF00',
    'Purple': '#800080',
    'Orange': '#FFA500',
    'Pink': '#FFC0CB',
    'Brown': '#A52A2A',
    'Gray': '#808080',
    'Cream': '#FFFDD0',
    'Navy': '#000080',
    'Beige': '#F5F5DC',
    'Gold': '#FFD700',
    'Silver': '#C0C0C0',
    'Coral': '#FF7F50',
    'Ivory': '#FFFFF0',
    'Lavender': '#E6E6FA',
    'Mint': '#98FF98',
    'Peach': '#FFDAB9',
    'Turquoise': '#40E0D0',
  };

  // ✅ إضافة image_url إذا لم يكن موجوداً
  const product = {
    ...item.product,
    image_url: item.product.image_url || item.product.image_path || '',
  };

  // ✅ إضافة hex إذا لم يكن موجوداً
  const color = {
    ...item.color,
    hex: item.color.hex || colorHexMap[item.color.name] || '#CCCCCC',
  };

  return {
    ...item,
    product,
    color,
  };
};

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [totalItems, setTotalItems] = useState(0);
  const [totalPrice, setTotalPrice] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { token } = useAuth();

  const refreshCart = useCallback(async () => {
    if (!token) {
      setItems([]);
      setTotalItems(0);
      setTotalPrice(0);
      return;
    }

    try {
      const response = await cartApi.getCart();
      if (response.success && response.data) {
        // ✅ تحسين البيانات قبل التخزين
        const enhancedItems = (response.data.items || []).map(enhanceCartItem);
        
        setItems(enhancedItems);
        setTotalItems(response.data.total_items || 0);
        setTotalPrice(response.data.total_price || 0);
      }
    } catch (err) {
      // Silent ignore
      console.error('Failed to refresh cart:', err);
    }
  }, [token]);

  useEffect(() => {
    refreshCart();
  }, [refreshCart]);

  const addToCart = useCallback(async (
    productId: number,
    colorId: number,
    sizeId: number,
    quantity: number
  ) => {
    if (!token) throw new Error('Must be logged in');
    setIsLoading(true);
    setError(null);
    try {
      await cartApi.addToCart(productId, colorId, sizeId, quantity);
      await refreshCart();
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to add item';
      setError(message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, [token, refreshCart]);

  const updateQuantity = useCallback(async (itemId: number, quantity: number) => {
    if (!token) throw new Error('Must be logged in');
    setIsLoading(true);
    setError(null);
    try {
      await cartApi.updateItem(itemId, quantity);
      await refreshCart();
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to update item';
      setError(message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, [token, refreshCart]);

  const removeItem = useCallback(async (itemId: number) => {
    if (!token) throw new Error('Must be logged in');
    setIsLoading(true);
    setError(null);
    try {
      await cartApi.removeItem(itemId);
      await refreshCart();
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to remove item';
      setError(message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, [token, refreshCart]);

  const clearCart = useCallback(async () => {
    if (!token) throw new Error('Must be logged in');
    setIsLoading(true);
    setError(null);
    try {
      await cartApi.clearCart();
      setItems([]);
      setTotalItems(0);
      setTotalPrice(0);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to clear cart';
      setError(message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, [token]);

  return (
    <CartContext.Provider
      value={{
        items,
        totalItems,
        totalPrice,
        isLoading,
        error,
        addToCart,
        updateQuantity,
        removeItem,
        clearCart,
        refreshCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart(): CartContextType {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}