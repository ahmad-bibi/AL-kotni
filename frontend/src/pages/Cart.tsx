import React from 'react';
import { Link, useNavigate } from 'react-router';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight, Package } from 'lucide-react';

export default function Cart() {
  const navigate = useNavigate();
  const { items, totalItems, totalPrice, updateQuantity, removeItem, isLoading } = useCart();
  const { isAuthenticated } = useAuth();

  const subtotal = totalPrice;
  const shipping = subtotal > 100 ? 0 : 15;
  const total = subtotal + shipping;

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-[#F5F0E8] flex items-center justify-center px-4">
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
    <div className="min-h-screen bg-[#F5F0E8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="font-serif text-3xl text-[#2C1810] mb-8">Shopping Cart</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => (
              <div key={item.id} className="bg-white rounded-2xl border border-[#E8DFD0] p-4 flex gap-4">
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
                        className="p-2 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg"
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
                onClick={() => {
                  if (!isAuthenticated) {
                    navigate('/login', { state: { from: '/checkout' } });
                  } else {
                    navigate('/checkout');
                  }
                }}
                className="w-full mt-6 py-3 bg-[#2C1810] text-white rounded-xl font-medium hover:bg-[#3D2418] transition-all flex items-center justify-center gap-2"
              >
                Proceed to Checkout <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}