// components/ProductCard.tsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Product } from "../../types";

import { Eye, ShoppingBag } from "lucide-react";

interface ProductCardProps {
  product: Product;
  variant?: 'default' | 'compact' | 'related';  // إضافة خاصية النوع
  scrollToTop?: boolean;  // إضافة خاصية التمرير
}

const PLACEHOLDER_IMAGE = '/images/AL-kotni.png';

export default function ProductCard({ product, variant = 'default', scrollToTop = false }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const navigate = useNavigate();
  
  const categoryName = product.category?.name || "Cotton Wear";
  const imageSrc = product.image_url || product.image_path || PLACEHOLDER_IMAGE;
  
  const formattedPrice = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2
  }).format(product.price);

  const handleNavigation = () => {
    if (scrollToTop) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
    navigate(`/products/${product.id}`);
  };

  // نسخة مصغرة للمنتجات ذات الصلة
  if (variant === 'related') {
    return (
      <div
        className="group relative cursor-pointer"
        onClick={handleNavigation}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div className="bg-white rounded-2xl overflow-hidden border border-[#ECE4D8] hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
          <div className="aspect-[4/5] overflow-hidden bg-[#F9F7F4] relative">
            <img
              src={imageSrc}
              alt={product.name}
              className={`w-full h-full object-cover transition-transform duration-500 ${
                isHovered ? "scale-110" : "scale-100"
              }`}
              onError={(e) => {
                (e.target as HTMLImageElement).src = PLACEHOLDER_IMAGE;
              }}
            />
            <div className={`absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center`}>
              <span className="bg-white/95 text-[#2C1810] px-3 py-1.5 rounded-xl text-xs font-medium flex items-center gap-1">
                <Eye className="w-3 h-3" /> Quick View
              </span>
            </div>
          </div>
          
          <div className="p-3 sm:p-4">
            <p className="text-[10px] sm:text-xs text-[#D4A853] uppercase tracking-wider truncate">
              {categoryName}
            </p>
            <h3 className="mt-1 text-[#2C1810] font-medium line-clamp-1 text-sm sm:text-base">
              {product.name}
            </h3>
            <p className="mt-2 font-bold text-[#2C1810] text-sm sm:text-base">
              {formattedPrice}
            </p>
          </div>
        </div>
      </div>
    );
  }

  // النسخة الكاملة (default)
  return (
    <div
      className="group relative cursor-pointer"
      onClick={handleNavigation}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative bg-white rounded-3xl overflow-hidden border border-[#EFE8DD] hover:border-[#D4A853]/40 hover:shadow-2xl transition-all duration-500">
        {/* Image Container */}
        <div className="block relative aspect-[4/5] overflow-hidden bg-[#F9F7F4]">
          {!imageLoaded && (
            <div className="absolute inset-0 bg-gradient-to-r from-[#F5F0E8] to-[#E8DFD0] animate-pulse" />
          )}
          <img
            src={imageSrc}
            alt={product.name}
            className={`w-full h-full object-cover transition-all duration-700 ${
              isHovered ? "scale-110" : "scale-100"
            } ${imageLoaded ? "opacity-100" : "opacity-0"}`}
            onLoad={() => setImageLoaded(true)}
            onError={(e) => {
              (e.target as HTMLImageElement).src = PLACEHOLDER_IMAGE;
            }}
          />

          {/* Badges */}
          <div className="absolute top-4 left-4 flex flex-col gap-2">
            {!product.is_active && (
              <span className="bg-red-500 text-white px-3 py-1 rounded-full text-xs font-medium shadow-sm">
                Out of Stock
              </span>
            )}
          </div>

          {/* Quick View Button */}
          <div className={`absolute bottom-4 left-4 right-4 transition-all duration-400 ${
            isHovered ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}>
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleNavigation();
              }}
              className="w-full bg-white/95 backdrop-blur-sm text-[#2C1810] py-3 rounded-xl flex items-center justify-center gap-2 text-sm font-medium hover:bg-[#2C1810] hover:text-white transition-all"
            >
              <Eye className="w-4 h-4" />
              Quick View
            </button>
          </div>
        </div>

        {/* Product Info */}
        <div className="p-5">
          <span className="text-[11px] text-[#D4A853] font-medium uppercase tracking-wider">
            {categoryName}
          </span>

          <h3 className="font-serif text-xl tracking-tight leading-snug text-[#2C1810] mt-1.5 mb-2 hover:text-[#D4A853] transition-colors line-clamp-2">
            {product.name}
          </h3>

          {product.sku && (
            <p className="text-[10px] text-[#8B7355] font-mono mb-2">
              SKU: {product.sku}
            </p>
          )}

          {product.description && (
            <p className="text-sm text-[#8B7355] line-clamp-2 mb-3 min-h-[3.5rem]">
              {product.description}
            </p>
          )}

          <div className="flex items-center justify-between mt-3 pt-2 border-t border-[#F5F0E8]">
            <div className="flex flex-col">
              <div className="flex items-center gap-2">
                <span className={`text-2xl font-semibold tracking-tight ${
                  !product.is_active ? 'text-[#8B7355] line-through' : 'text-[#2C1810]'
                }`}>
                  {formattedPrice}
                </span>
              </div>
            </div>

            <button
              onClick={(e) => {
                e.stopPropagation();
                if (product.is_active) {
                  handleNavigation();
                }
              }}
              className={`p-2.5 rounded-xl transition-all duration-300 ${
                product.is_active
                  ? 'bg-[#F5F0E8] text-[#2C1810] hover:bg-[#D4A853] hover:text-white'
                  : 'bg-[#E8DFD0] text-[#8B7355] cursor-not-allowed'
              }`}
              aria-label="View product"
              disabled={!product.is_active}
            >
              <ShoppingBag className="w-4 h-4" />
            </button>
          </div>

          <div className="mt-3 pt-2 border-t border-[#F5F0E8]">
            <p className={`text-xs flex items-center gap-1.5 ${
              product.is_active ? 'text-green-600' : 'text-red-500'
            }`}>
              <span className={`w-1.5 h-1.5 rounded-full ${
                product.is_active ? 'bg-green-600 animate-pulse' : 'bg-red-500'
              }`}></span>
              {product.is_active ? 'In Stock' : 'Out of Stock'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}