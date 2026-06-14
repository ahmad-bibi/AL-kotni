// ============================================
// Product Detail Page — Full product view with variant selection
// Connected to PHP Backend API
// ============================================

import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router';
import { useCart } from '../context/CartContext';
import { useApi } from '../hooks/useApi';
import { productApi, adaptProduct } from '../api/products';
import type { Product, ProductVariant } from '../types';
import {
  ArrowLeft,
  ShoppingBag,
  Heart,
  Star,
  Check,
  AlertCircle,
  Minus,
  Plus,
} from 'lucide-react';

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addToCart, isLoading: cartLoading } = useCart();

  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [selectedColor, setSelectedColor] = useState<string>('');
  const [quantity, setQuantity] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);

  // ✅ جلب المنتج من API
  const {
    data: response,
    loading,
    error,
  } = useApi(
    () => productApi.getProductById(Number(id)),
    { immediate: !!id }
  );

  // ✅ استخراج البيانات بأمان
  const product: Product | null = response?.success ? adaptProduct(response.data.product) : null;
  const variants: ProductVariant[] = response?.data?.variants || [];
  // ✅ استخراج المقاسات والألوان كـ strings
  const sizes: string[] = [...new Set(variants.map((v) => {
    if (typeof v.size === 'object' && v.size !== null) return v.size.name;
    return String(v.size || '');
  }))];

  const colors: string[] = [...new Set(variants.map((v) => {
    if (typeof v.color === 'object' && v.color !== null) return v.color.name;
    return String(v.color || '');
  }))];

  // ✅ البحث عن المتغير المحدد
  const selectedVariant = variants.find((v) => {
    const variantSize = typeof v.size === 'object' ? v.size?.name : String(v.size || '');
    const variantColor = typeof v.color === 'object' ? v.color?.name : String(v.color || '');
    return variantSize === selectedSize && variantColor === selectedColor;
  });

  // ✅ الألوان المتاحة للمقاس المحدد
  const availableColorsForSize: string[] = selectedSize
    ? [...new Set(variants
      .filter((v) => {
        const variantSize = typeof v.size === 'object' ? v.size?.name : String(v.size || '');
        return variantSize === selectedSize;
      })
      .map((v) => {
        if (typeof v.color === 'object' && v.color !== null) return v.color.name;
        return String(v.color || '');
      })
    )]
    : colors;

  // ✅ المقاسات المتاحة للون المحدد
  const availableSizesForColor: string[] = selectedColor
    ? [...new Set(variants
      .filter((v) => {
        const variantColor = typeof v.color === 'object' ? v.color?.name : String(v.color || '');
        return variantColor === selectedColor;
      })
      .map((v) => {
        if (typeof v.size === 'object' && v.size !== null) return v.size.name;
        return String(v.size || '');
      })
    )]
    : sizes;

  // ✅ إعادة تعيين عند تغيير المنتج
  useEffect(() => {
    setSelectedSize('');
    setSelectedColor('');
    setQuantity(1);
    setAddedToCart(false);
    setSelectedImage(0);
  }, [id]);

  // ✅ إضافة للسلة
  const handleAddToCart = async () => {
    if (!selectedVariant || !product) return;

    // ✅ استخراج color_id و size_id بأمان
    const colorId = typeof selectedVariant.color === 'object'
      ? selectedVariant.color?.id
      : selectedVariant.color_id;

    const sizeId = typeof selectedVariant.size === 'object'
      ? selectedVariant.size?.id
      : selectedVariant.size_id;

    try {
      await addToCart(
        product.id,
        colorId ?? 0,
        sizeId ?? 0,
        quantity
      );
      setAddedToCart(true);
      setTimeout(() => setAddedToCart(false), 2000);
    } catch {
      // Error handled by cart context
    }
  };

  // دالة مساعدة لعرض صورة بأمان مع بديل تلقائي
  const SafeImage: React.FC<{
    src: string | undefined;
    alt: string;
    className?: string;
    fallbackClassName?: string;
  }> = ({ src, alt, className = '', fallbackClassName = '' }) => {
    const [error, setError] = useState(false);

    if (!src || error) {
      return (
        <div className={`flex items-center justify-center bg-[#E8DFD0] ${fallbackClassName}`}>
          <ShoppingBag className="w-8 h-8 text-[#8B7355]/30" />
        </div>
      );
    }

    return (
      <img
        src={src}
        alt={alt}
        className={className}
        onError={() => setError(true)}
      />
    );
  };
  // ════════════ حالة التحميل ════════════
  if (loading) {
    return (
      <div className="min-h-screen bg-[#F5F0E8] flex items-center justify-center">
        <div className="w-10 h-10 border-3 border-[#D4A853]/30 border-t-[#D4A853] rounded-full animate-spin" />
      </div>
    );
  }

  // ════════════ خطأ أو منتج غير موجود ════════════
  if (error || !product) {
    return (
      <div className="min-h-screen bg-[#F5F0E8] flex items-center justify-center px-4">
        <div className="text-center">
          <AlertCircle className="w-12 h-12 text-red-400 mx-auto mb-4" />
          <h2 className="text-xl font-serif text-[#2C1810] mb-2">Product Not Found</h2>
          <p className="text-[#8B7355] mb-6">{error || 'This product does not exist.'}</p>
          <Link
            to="/products"
            className="px-6 py-2 bg-[#2C1810] text-white rounded-xl hover:bg-[#3D2418] transition-all inline-block"
          >
            Browse Products
          </Link>
        </div>
      </div>
    );
  }

  // ✅ الصور
  const images: string[] = product.images && product.images.length > 0
    ? product.images
    : [product.image_path || '/placeholder.jpg'];

  // ✅ التصنيف
  const categoryName = product.category_name || product.category?.name || '';

  // ✅ الخصم
  const discount = product.original_price
    ? Math.round(((product.original_price - product.price) / product.original_price) * 100)
    : 0;

    
console.log({
  selectedVariant,
  cartLoading,
  stock: selectedVariant?.stock,
});
  return (
    <div className="min-h-screen bg-[#F5F0E8]">
      {/* ════════════ Breadcrumb ════════════ */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-2">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-[#8B7355] hover:text-[#2C1810] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Back
        </button>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

          {/* img */}
          <div className="aspect-square rounded-2xl overflow-hidden bg-white shadow-lg">
            <SafeImage
              src={images[selectedImage]}
              alt={product.name}
              className="w-full h-full object-cover"
              fallbackClassName="w-full h-full"
            />
          </div>

          {/* small img */}
          {images.length > 1 && (
            <div className="flex gap-3 overflow-x-auto">
              {images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(idx)}
                  className={`w-20 h-20 rounded-xl overflow-hidden border-2 transition-all flex-shrink-0 ${selectedImage === idx ? 'border-[#D4A853]' : 'border-transparent'
                    }`}
                >
                  <SafeImage
                    src={img}
                    alt={product.name}
                    className="w-full h-full object-cover"
                    fallbackClassName="w-full h-full"
                  />
                </button>
              ))}
            </div>
          )}

          {/* ════════════ Info ════════════ */}
          <div className="space-y-6">
            {/* Category */}
            {categoryName && (
              <span className="inline-block px-3 py-1 bg-[#D4A853]/10 text-[#D4A853] text-xs font-medium rounded-full uppercase tracking-wider">
                {categoryName}
              </span>
            )}

            {/* Title */}
            <h1 className="font-serif text-3xl md:text-4xl text-[#2C1810]">{product.name}</h1>

            {/* Rating */}
            {(product.rating || product.review_count) && (
              <div className="flex items-center gap-2">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${i < Math.floor(product.rating || 0)
                          ? 'text-[#D4A853] fill-[#D4A853]'
                          : 'text-[#E8DFD0]'
                        }`}
                    />
                  ))}
                </div>
                <span className="text-sm text-[#8B7355]">
                  {product.rating} ({product.review_count} reviews)
                </span>
              </div>
            )}

            {/* Price */}
            <div className="flex items-baseline gap-3">
              <span className="text-3xl font-bold text-[#2C1810]">
                ${Number(product.price).toFixed(2)}
              </span>
              {product.original_price && (
                <>
                  <span className="text-xl text-[#8B7355] line-through">
                    ${Number(product.original_price).toFixed(2)}
                  </span>
                  <span className="px-2 py-1 bg-red-100 text-red-700 text-xs font-bold rounded-lg">
                    -{discount}%
                  </span>
                </>
              )}
            </div>

            {/* Description */}
            {product.description && (
              <p className="text-[#8B7355] leading-relaxed">{product.description}</p>
            )}

            {/* Divider */}
            <div className="h-px bg-[#E8DFD0]" />

            {/* ════════════ Size Selector ════════════ */}
            {sizes.length > 0 && (
              <div>
                <label className="block text-sm font-medium text-[#2C1810] mb-2">
                  Size {selectedSize && <span className="text-[#8B7355] font-normal">— {selectedSize}</span>}
                </label>
                <div className="flex flex-wrap gap-2">
                  {sizes.map((size) => {
                    const isAvailable = availableSizesForColor.includes(size);
                    const isSelected = selectedSize === size; //This comparison appears to be unintentional because the types 'string' and '{ id: number; name: string; group?: string | undefined; } | undefined' have no overlap.
                    return (
                      <button
                        key={size}
                        onClick={() => isAvailable && setSelectedSize(size)}
                        disabled={!isAvailable}
                        className={`px-4 py-2 rounded-xl border-2 text-sm font-medium transition-all ${isSelected
                            ? 'border-[#D4A853] bg-[#D4A853] text-white'
                            : isAvailable
                              ? 'border-[#E8DFD0] text-[#2C1810] hover:border-[#D4A853]/50'
                              : 'border-[#E8DFD0]/50 text-[#E8DFD0] cursor-not-allowed opacity-50'
                          }`}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* ════════════ Color Selector ════════════ */}
            {colors.length > 0 && (
              <div>
                <label className="block text-sm font-medium text-[#2C1810] mb-2">
                  Color {selectedColor && <span className="text-[#8B7355] font-normal">— {selectedColor}</span>}
                </label>
                <div className="flex flex-wrap gap-2">
                  {colors.map((color) => {
                    const isAvailable = availableColorsForSize.includes(color);
                    const isSelected = selectedColor === color;
                    return (
                      <button
                        key={color}
                        onClick={() => isAvailable && setSelectedColor(color)}
                        disabled={!isAvailable}
                        className={`px-4 py-2 rounded-xl border-2 text-sm font-medium transition-all ${isSelected
                            ? 'border-[#D4A853] bg-[#D4A853]/10 text-[#2C1810]'
                            : isAvailable
                              ? 'border-[#E8DFD0] text-[#2C1810] hover:border-[#D4A853]/50'
                              : 'border-[#E8DFD0]/50 text-[#E8DFD0] cursor-not-allowed opacity-50'
                          }`}
                      >
                        {color}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* ════════════ Stock Status ════════════ */}
            {selectedVariant && (
              <div className="flex items-center gap-2 text-sm">
                {(selectedVariant.stock_quantity ?? selectedVariant.stock ?? 0) > 0 ? (
                  <>
                    <Check className="w-4 h-4 text-green-600" />
                    <span className="text-green-700">
                      In Stock — {selectedVariant.stock_quantity ?? selectedVariant.stock} available
                    </span>
                  </>
                ) : (
                  <>
                    <AlertCircle className="w-4 h-4 text-red-500" />
                    <span className="text-red-600">Out of Stock</span>
                  </>
                )}
              </div>
            )}
            {/* ════════════ Quantity & Add to Cart ════════════ */}
            <div className="flex flex-wrap items-center gap-4">
              {/* Quantity */}
              <div className="flex items-center border-2 border-[#E8DFD0] rounded-xl">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-4 py-3 text-[#8B7355] hover:text-[#2C1810] transition-colors"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-12 text-center font-medium text-[#2C1810]">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-4 py-3 text-[#8B7355] hover:text-[#2C1810] transition-colors"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              {/* Add to Cart Button */}
              <button
                onClick={handleAddToCart}
                disabled={
                  !selectedVariant ||
                  (selectedVariant.stock_quantity ?? selectedVariant.stock ?? 0) <= 0 ||
                  cartLoading
                }
                className={`flex-1 min-w-[200px] py-3 rounded-xl font-medium transition-all flex items-center justify-center gap-2 ${addedToCart
                    ? 'bg-green-600 text-white'
                    : 'bg-[#2C1810] text-white hover:bg-[#3D2418]'
                  } disabled:opacity-50 disabled:cursor-not-allowed`}
              >
                {cartLoading ? (
                  <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : addedToCart ? (
                  <>
                    <Check className="w-5 h-5" /> Added!
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-5 h-5" /> Add to Cart
                  </>
                )}
              </button>

              {/* Wishlist (ديكور فقط حالياً) */}
              <button className="p-3 border-2 border-[#E8DFD0] rounded-xl text-[#8B7355] hover:border-red-300 hover:text-red-500 transition-all">
                <Heart className="w-5 h-5" />
              </button>
            </div>

            {/* SKU */}
            {selectedVariant?.sku && (
              <p className="text-xs text-[#8B7355]">SKU: {selectedVariant.sku}</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}