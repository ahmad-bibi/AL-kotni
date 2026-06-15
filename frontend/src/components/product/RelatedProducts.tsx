// components/RelatedProducts.tsx
import { Link } from "react-router-dom";
import { Product } from "../../api/products";
import { ShoppingBag, ChevronRight } from "lucide-react";
import ProductCard from "./ProductCard";  // إعادة استخدام ProductCard

interface RelatedProductsProps {
  products: Product[];
  loading: boolean;
}

export default function RelatedProducts({ products, loading }: RelatedProductsProps) {
  if (loading) {
    return (
      <section className="mt-16 pt-8 border-t border-[#E8DFD0]">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="font-serif text-2xl text-[#2C1810]">You May Also Like</h2>
            <p className="text-[#8B7355] text-sm mt-1">Similar products you might be interested in</p>
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="animate-pulse">
              <div className="bg-[#E8DFD0] rounded-2xl aspect-[4/5]"></div>
              <div className="mt-3 h-4 bg-[#E8DFD0] rounded w-2/3"></div>
              <div className="mt-2 h-3 bg-[#E8DFD0] rounded w-1/3"></div>
            </div>
          ))}
        </div>
      </section>
    );
  }

  if (products.length === 0) {
    return (
      <section className="mt-16 pt-8 border-t border-[#E8DFD0]">
        <div className="text-center py-12 bg-white rounded-2xl border border-[#E8DFD0]">
          <ShoppingBag className="w-12 h-12 text-[#E8DFD0] mx-auto mb-3" />
          <p className="text-[#8B7355]">No related products found</p>
          <Link to="/products" className="inline-block mt-3 text-[#D4A853] hover:text-[#2C1810] text-sm">
            Browse all products →
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="mt-16 pt-8 border-t border-[#E8DFD0]">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="font-serif text-2xl text-[#2C1810]">You May Also Like</h2>
          <p className="text-[#8B7355] text-sm mt-1">Similar products you might be interested in</p>
        </div>
        <Link to="/products" className="text-[#D4A853] hover:text-[#2C1810] transition-colors text-sm font-medium flex items-center gap-1">
          View All <ChevronRight className="w-4 h-4" />
        </Link>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 sm:gap-6">
        {products.map((product) => (
          <ProductCard 
            key={product.id} 
            product={product} 
            variant="related"  // استخدام النسخة المصغرة
            scrollToTop={true}  // التمرير لأعلى عند الضغط
          />
        ))}
      </div>
    </section>
  );
}