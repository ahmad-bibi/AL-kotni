// components/cart/CartSummary.tsx
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

interface CartSummaryProps {
  subtotal: number;
  shipping: number;
  total: number;
  totalItems: number;
  onCheckout: () => void;
  isAuthenticated: boolean;
}

export default function CartSummary({
  subtotal,
  shipping,
  total,
  totalItems,
  onCheckout,
  isAuthenticated,
}: CartSummaryProps) {
  return (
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
        onClick={onCheckout}
        className="w-full mt-6 py-3 bg-[#2C1810] text-white rounded-xl font-medium hover:bg-[#D4A853] transition-all flex items-center justify-center gap-2 group"
      >
        Proceed to Checkout <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
      </button>

      {!isAuthenticated && (
        <p className="text-xs text-center text-[#8B7355] mt-3">
          Please <Link to="/login" className="text-[#D4A853] hover:underline">sign in</Link> to checkout
        </p>
      )}
    </div>
  );
}