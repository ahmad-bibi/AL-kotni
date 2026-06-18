// pages/Cart.tsx
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { checkoutApi } from "../api/checkout";
import CartItem from "../components/cart/CartItem";
import CartSummary from "../components/cart/CartSummary";
import CartEmpty from "../components/cart/CartEmpty";
import CheckoutModal from "../components/cart/CheckoutModal";


export default function Cart() {
  const navigate = useNavigate();
  const { items, totalItems, totalPrice, updateQuantity, removeItem, isLoading, clearCart } = useCart();
  const { isAuthenticated } = useAuth();

  // Checkout Modal State
  const [isCheckoutModalOpen, setIsCheckoutModalOpen] = useState(false);
  const [isPlacingOrder, setIsPlacingOrder] = useState(false);
  const [orderError, setOrderError] = useState<string | null>(null);
  const [orderSuccess, setOrderSuccess] = useState(false);
  const [orderId, setOrderId] = useState<number | null>(null);

  // Calculations
  const subtotal = totalPrice;
  const shipping = subtotal > 100 ? 0 : 15;
  const total = subtotal + shipping;

  const handleOpenCheckout = () => {
    if (!isAuthenticated) {
      navigate('/login', { state: { from: '/cart' } });
    } else {
      setIsCheckoutModalOpen(true);
    }
  };

  const handlePlaceOrder = async () => {
    setIsPlacingOrder(true);
    setOrderError(null);

    try {
      const response = await checkoutApi.createOrder();

      if (response.success) {
        setOrderId(response.data.order_id);
        setOrderSuccess(true);
        await clearCart();

        setTimeout(() => {
          setIsCheckoutModalOpen(false);
          setOrderSuccess(false);
          navigate('/orders');
        }, 2000);
      } else {
        setOrderError(response.message || "Failed to place order");
      }
    } catch (err: any) {
      setOrderError(
        err.response?.data?.message || "Failed to place order. Please try again."
      );
    } finally {
      setIsPlacingOrder(false);
    }
  };

  const handleCloseModal = () => {
    if (!isPlacingOrder && !orderSuccess) {
      setIsCheckoutModalOpen(false);
      setOrderError(null);
    }
  };

  // Empty Cart
  if (items.length === 0) {
    return <CartEmpty />;
  }

  // Loading State
  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#F9F7F4] flex items-center justify-center pt-28">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-[#D4A853] border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-[#8B7355]">Loading your cart...</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="min-h-screen bg-[#F9F7F4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pt-28">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm text-[#8B7355] mb-6">
            <Link to="/" className="hover:text-[#D4A853] transition-colors">Home</Link>
            <span>/</span>
            <span className="text-[#2C1810]">Shopping Cart</span>
          </div>

          <h1 className="font-serif text-3xl text-[#2C1810] mb-8">Shopping Cart</h1>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {items.map((item) => (
                <CartItem
                  key={item.id}
                  item={item}
                  // Type 'CartItem' is not assignable to type '{ id: number; quantity: number; subtotal: number; product: { id: number; name: string; price: number; image_path: string; image_url?: string | undefined; }; color: { id: number; name: string; hex: string; }; size: { ...; }; }'.
                  // Types of property 'color' are incompatible.
                  //   Property 'hex' is missing in type '{ id: number; name: string; }' but required in type '{ id: number; name: string; hex: string; }'.
                  onUpdateQuantity={updateQuantity}
                  onRemove={removeItem}
                  isLoading={isLoading}
                />
              ))}
            </div>

            {/* Cart Summary */}
            <div className="lg:col-span-1">
              <CartSummary
                subtotal={subtotal}
                shipping={shipping}
                total={total}
                totalItems={totalItems}
                onCheckout={handleOpenCheckout}
                isAuthenticated={isAuthenticated}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Checkout Modal */}
      <CheckoutModal
        isOpen={isCheckoutModalOpen}
        isPlacingOrder={isPlacingOrder}
        orderSuccess={orderSuccess}
        orderId={orderId}
        orderError={orderError}
        items={items}
        subtotal={subtotal}
        shipping={shipping}
        total={total}
        totalItems={totalItems}
        onClose={handleCloseModal}
        onConfirm={handlePlaceOrder}
      />

      {/* Animations */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideUp {
          from { 
            opacity: 0;
            transform: translateY(20px);
          }
          to { 
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.2s ease-out;
        }
        .animate-slideUp {
          animation: slideUp 0.3s ease-out;
        }
      `}</style>
    </>
  );
}