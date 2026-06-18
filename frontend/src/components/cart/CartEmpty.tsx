// components/cart/CartEmpty.tsx
import { Link } from 'react-router-dom';
import { ShoppingBag, ArrowRight } from 'lucide-react';

export default function CartEmpty() {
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