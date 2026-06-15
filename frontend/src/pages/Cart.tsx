import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight, Package, X, Truck, Banknote, Loader2, Check, AlertCircle } from 'lucide-react';
import { checkoutApi } from "../api/checkout";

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
        // Close modal after 2 seconds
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

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-[#F9F7F4] flex items-center justify-center px-4">
        <div className="text-center">
          <ShoppingBag className="w-16 h-16 text-[#E8DFD0] mx-auto mb-4" />
          <h2 className="text-2xl font-serif text-[#2C1810] mb-2">Your Cart is Empty</h2>
          <p className="text-[#8B7355] mb-6">Discover our premium cotton collection</p>
          <Link
            to="/products"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#2C1810] text-white rounded-xl hover:bg-[#3D2418] transition-all"
          >
            Browse Products <ArrowRight className="w-4 h-4" />
          </Link>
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
            <div className="lg:col-span-2 space-y-4">
              {items.map((item) => (
                <div key={item.id} className="bg-white rounded-2xl border border-[#E8DFD0] p-4 flex gap-4 hover:shadow-md transition-shadow">
                  <Link to={`/products/${item.product.id}`} className="w-24 h-24 flex-shrink-0 rounded-xl overflow-hidden bg-[#F5F0E8]">
                    <img
                      src={item.product.image_path || '/placeholder.jpg'}
                      alt={item.product.name}
                      className="w-full h-full object-cover"
                    />
                  </Link>

                  <div className="flex-1 min-w-0">
                    <Link to={`/products/${item.product.id}`}>
                      <h3 className="font-serif text-lg text-[#2C1810] hover:text-[#D4A853] transition-colors truncate">
                        {item.product.name}
                      </h3>
                    </Link>
                    <p className="text-sm text-[#8B7355] mt-1">
                      Size: {item.size.name} · Color: {item.color.name}
                    </p>

                    <div className="flex items-center justify-between mt-3">
                      <div className="flex items-center border border-[#E8DFD0] rounded-lg">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          disabled={isLoading || item.quantity <= 1}
                          className="px-3 py-1.5 text-[#8B7355] hover:text-[#2C1810] disabled:opacity-50"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-8 text-center text-sm font-medium text-[#2C1810]">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          disabled={isLoading}
                          className="px-3 py-1.5 text-[#8B7355] hover:text-[#2C1810] disabled:opacity-50"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <div className="flex items-center gap-4">
                        <span className="font-bold text-[#2C1810]">${item.subtotal.toFixed(2)}</span>
                        <button
                          onClick={() => removeItem(item.id)}
                          disabled={isLoading}
                          className="p-2 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="lg:col-span-1">
              <div className="bg-white rounded-2xl border border-[#E8DFD0] p-6 sticky top-24">
                <h2 className="font-serif text-xl text-[#2C1810] mb-6">Order Summary</h2>

                <div className="space-y-3 text-sm">
                  <div className="flex justify-between text-[#8B7355]">
                    <span>Subtotal ({totalItems} items)</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-[#8B7355]">
                    <span>Shipping</span>
                    <span>{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span>
                  </div>
                  <div className="h-px bg-[#E8DFD0] my-3" />
                  <div className="flex justify-between text-lg font-bold text-[#2C1810]">
                    <span>Total</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                </div>

                <button
                  onClick={handleOpenCheckout}
                  className="w-full mt-6 py-3 bg-[#2C1810] text-white rounded-xl font-medium hover:bg-[#D4A853] transition-all flex items-center justify-center gap-2 group"
                >
                  Proceed to Checkout <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Checkout Modal */}
      {isCheckoutModalOpen && (
        <>
          {/* Backdrop */}
          <div 
            className="fixed inset-0 bg-black/50 z-50 backdrop-blur-sm animate-fadeIn"
            onClick={handleCloseModal}
          />
          
          {/* Modal */}
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl max-w-md w-full max-h-[90vh] overflow-y-auto animate-slideUp">
              {/* Modal Header */}
              <div className="sticky top-0 bg-white border-b border-[#E8DFD0] p-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Package className="w-5 h-5 text-[#D4A853]" />
                  <h2 className="font-serif text-xl text-[#2C1810]">Confirm Order</h2>
                </div>
                {!isPlacingOrder && !orderSuccess && (
                  <button
                    onClick={handleCloseModal}
                    className="p-2 hover:bg-[#F5F0E8] rounded-full transition-colors"
                  >
                    <X className="w-5 h-5 text-[#8B7355]" />
                  </button>
                )}
              </div>

              {/* Modal Content */}
              <div className="p-6">
                {orderSuccess ? (
                  <div className="text-center py-8">
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Check className="w-8 h-8 text-green-600" />
                    </div>
                    <h3 className="text-xl font-serif text-[#2C1810] mb-2">Order Confirmed!</h3>
                    <p className="text-[#8B7355] mb-2">
                      Your order <strong>#{orderId}</strong> has been placed.
                    </p>
                    <p className="text-sm text-green-600">Redirecting to orders...</p>
                  </div>
                ) : (
                  <>
                    {/* Order Summary */}
                    <div className="mb-6">
                      <h3 className="font-medium text-[#2C1810] mb-3">Order Summary</h3>
                      <div className="space-y-2 text-sm max-h-60 overflow-y-auto">
                        {items.slice(0, 5).map((item) => (
                          <div key={item.id} className="flex justify-between py-2 border-b border-[#E8DFD0]">
                            <div>
                              <p className="text-[#2C1810]">{item.product.name}</p>
                              <p className="text-xs text-[#8B7355]">
                                {item.size.name} · {item.color.name} · Qty: {item.quantity}
                              </p>
                            </div>
                            <span className="font-medium text-[#2C1810]">${item.subtotal.toFixed(2)}</span>
                          </div>
                        ))}
                        {items.length > 5 && (
                          <p className="text-xs text-[#8B7355] text-center pt-2">
                            +{items.length - 5} more items
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Payment Method */}
                    <div className="mb-6 p-4 rounded-xl border-2 border-[#D4A853] bg-[#D4A853]/5">
                      <div className="flex items-center gap-2 mb-1">
                        <Banknote className="w-5 h-5 text-[#2C1810]" />
                        <span className="font-medium text-[#2C1810]">Cash on Delivery</span>
                      </div>
                      <p className="text-sm text-[#8B7355]">Pay when you receive your order</p>
                    </div>

                    {/* Totals */}
                    <div className="space-y-2 text-sm mb-6 p-4 bg-[#F9F7F4] rounded-xl">
                      <div className="flex justify-between">
                        <span className="text-[#8B7355]">Subtotal ({totalItems} items)</span>
                        <span className="text-[#2C1810]">${subtotal.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#8B7355]">Shipping</span>
                        <span className="text-green-600">{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span>
                      </div>
                      <div className="h-px bg-[#E8DFD0] my-2" />
                      <div className="flex justify-between text-lg font-bold">
                        <span className="text-[#2C1810]">Total</span>
                        <span className="text-[#2C1810]">${total.toFixed(2)}</span>
                      </div>
                    </div>

                    {/* Error */}
                    {orderError && (
                      <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm flex items-center gap-2">
                        <AlertCircle className="w-4 h-4 flex-shrink-0" />
                        {orderError}
                      </div>
                    )}

                    {/* Actions */}
                    <div className="flex gap-3">
                      <button
                        onClick={handleCloseModal}
                        disabled={isPlacingOrder}
                        className="flex-1 py-3 border-2 border-[#E8DFD0] text-[#2C1810] rounded-xl hover:bg-[#F5F0E8] transition-all disabled:opacity-50"
                      >
                        Cancel
                      </button>
                      <button
                        onClick={handlePlaceOrder}
                        disabled={isPlacingOrder}
                        className="flex-1 py-3 bg-[#2C1810] text-white rounded-xl hover:bg-[#D4A853] transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                      >
                        {isPlacingOrder ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            Processing...
                          </>
                        ) : (
                          <>
                            <Truck className="w-4 h-4" />
                            Confirm Order
                          </>
                        )}
                      </button>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </>
      )}

      {/* Add animations to your global CSS or tailwind.config.js */}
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