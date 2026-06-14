// ============================================
// Cart Context — Global cart state management
// ============================================

import { createContext, useContext, useState, useCallback, useEffect, ReactNode } from 'react';
import { cartApi } from '../api/cart';
import { useAuth } from './AuthContext';

interface CartItem {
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
      if (response.success) {
        setItems(response.data?.items || []);
        setTotalItems(response.data?.total_items || 0);
        setTotalPrice(response.data?.total_price || 0);
      }
    } catch {
      // Silently ignore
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