import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useProtectedRoute } from "../hooks/useProtectedRoute";
import { checkoutApi } from "../api/checkout";
import {
  Package,
  ArrowLeft,
  Check,
  AlertCircle,
  Truck,
  Banknote,
  Loader2,
} from "lucide-react";

export default function Checkout() {
  useProtectedRoute("/login");
  const navigate = useNavigate();
  const { items, totalItems, totalPrice, clearCart } = useCart();


  const [isPlacingOrder, setIsPlacingOrder] = useState(false);
  const [orderError, setOrderError] = useState<string | null>(null);
  const [orderSuccess, setOrderSuccess] = useState(false);
  const [orderId, setOrderId] = useState<number | null>(null);

  // Cart is empty
  if (items.length === 0 && !orderSuccess) {
    return (
      <div className="min-h-screen bg-[#F5F0E8] flex items-center justify-center px-4">
        <div className="text-center">
          <Package className="w-12 h-12 text-[#E8DFD0] mx-auto mb-4" />
          <h2 className="text-xl font-serif text-[#2C1810] mb-2">Your cart is empty</h2>
          <p className="text-[#8B7355] mb-4">Add some items before checkout</p>
          <Link
            to="/products"
            className="px-6 py-2 bg-[#2C1810] text-white rounded-xl hover:bg-[#3D2418] inline-block"
          >
            Browse Products
          </Link>
        </div>
      </div>
    );
  }

  // Success state
  if (orderSuccess && orderId) {
    return (
      <div className="min-h-screen bg-[#F5F0E8] flex items-center justify-center px-4">
        <div className="text-center max-w-md">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <Check className="w-10 h-10 text-green-600" />
          </div>
          <h2 className="font-serif text-3xl text-[#2C1810] mb-2">Order Confirmed!</h2>
          <p className="text-[#8B7355] mb-2">
            Your order <strong>#{orderId}</strong> has been placed successfully.
          </p>
          <p className="text-sm text-[#8B7355] mb-8">
            Payment method: Cash on Delivery
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button
              onClick={() => navigate("/orders")}
              className="px-6 py-3 bg-[#2C1810] text-white rounded-xl hover:bg-[#3D2418] transition-all"
            >
              View My Orders
            </button>
            <button
              onClick={() => navigate("/products")}
              className="px-6 py-3 border-2 border-[#E8DFD0] text-[#2C1810] rounded-xl hover:border-[#D4A853] transition-all"
            >
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    );
  }

  const handlePlaceOrder = async () => {
    setIsPlacingOrder(true);
    setOrderError(null);

    try {
      const response = await checkoutApi.createOrder();

      if (response.success) {
        setOrderId(response.data.order_id);
        setOrderSuccess(true);
        await clearCart();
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

  return (
    <div className="min-h-screen bg-[#F5F0E8] pt-28">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back button */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-[#8B7355] hover:text-[#2C1810] mb-6"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Cart
        </button>

        <div className="flex items-center gap-2 text-sm text-[#8B7355] mb-4">
          <Link to="/">Home</Link>
          <span>/</span>
          <Link to="/cart">Cart</Link>
          <span>/</span>
          <span className="text-[#2C1810]">Checkout</span>
        </div>
        {/* Error */}
        {orderError && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl text-red-700 flex items-center gap-2">
            <AlertCircle className="w-5 h-5 flex-shrink-0" />
            {orderError}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Order Summary */}
          <div className="md:col-span-2 bg-white rounded-2xl border border-[#E8DFD0] p-6">
            <h2 className="font-serif text-xl text-[#2C1810] mb-4">Order Items</h2>

            <div className="space-y-3">
              {items.map((item) => (
                <div key={item.id} className="flex gap-3 py-3 border-b border-[#E8DFD0] last:border-0">
                  <img
                    src={item.product.image_path || "/images/placeholder.jpg"}
                    alt={item.product.name}
                    className="w-16 h-16 rounded-lg object-cover bg-[#F5F0E8]"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-[#2C1810] truncate">{item.product.name}</p>
                    <p className="text-sm text-[#8B7355]">
                      {item.color.name} · {item.size.name} · Qty: {item.quantity}
                    </p>
                    <p className="font-medium text-[#2C1810]">${item.subtotal.toFixed(2)}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Payment & Action */}
          <div className="bg-white rounded-2xl border border-[#E8DFD0] p-6 h-fit sticky top-24">
            <h2 className="font-serif text-xl text-[#2C1810] mb-4">Payment</h2>

            {/* COD Only */}
            <div className="p-4 rounded-xl border-2 border-[#D4A853] bg-[#D4A853]/5 mb-4">
              <div className="flex items-center gap-2 mb-1">
                <Banknote className="w-5 h-5 text-[#2C1810]" />
                <span className="font-medium text-[#2C1810]">Cash on Delivery</span>
              </div>
              <p className="text-sm text-[#8B7355]">Pay when you receive your order</p>
            </div>

            {/* Totals */}
            <div className="space-y-2 text-sm mb-4">
              <div className="flex justify-between text-[#8B7355]">
                <span>Items ({totalItems})</span>
                <span>${totalPrice.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-[#8B7355]">
                <span>Shipping</span>
                <span className="text-green-600 font-medium">Free</span>
              </div>
              <div className="h-px bg-[#E8DFD0] my-2" />
              <div className="flex justify-between text-lg font-bold text-[#2C1810]">
                <span>Total</span>
                <span>${totalPrice.toFixed(2)}</span>
              </div>
            </div>

            {/* Place Order Button */}
            <button
              onClick={handlePlaceOrder}
              disabled={isPlacingOrder}
              className="w-full py-3 bg-[#D4A853] text-white rounded-xl font-medium hover:bg-[#C49A48] disabled:opacity-50 transition-all flex items-center justify-center gap-2"
            >
              {isPlacingOrder ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Placing Order...
                </>
              ) : (
                <>
                  <Truck className="w-4 h-4" /> Place Order
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}