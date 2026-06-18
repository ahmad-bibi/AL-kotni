import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { productApi} from "../api/products";
import { Product ,ProductVariant} from "../types";

import RelatedProducts from "../components/product/RelatedProducts";
import {
  ShoppingBag,
  Heart,
  Check,
  AlertCircle,
  Minus,
  Plus,
  Loader2,
} from "lucide-react";

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const { addToCart, isLoading: cartLoading } = useCart();

  const [product, setProduct] = useState<Product | null>(null);
  const [variants, setVariants] = useState<ProductVariant[]>([]);
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [loadingRelated, setLoadingRelated] = useState(false);

  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColor, setSelectedColor] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);

  // جلب المنتج
  useEffect(() => {
    if (!id) return;
    setLoading(true);
    setError(null);

    productApi
      .getProductById(Number(id))
      .then((response) => {
        if (response.success) {
          setProduct(response.data.product);
          setVariants(response.data.variants || []);

          if (response.data.product) {
            fetchRelatedProducts(response.data.product);
          }
        } else {
          setError("Product not found");
        }
      })
      .catch((err) => {
        setError(err.response?.data?.message || "Failed to load product");
      })
      .finally(() => setLoading(false));
  }, [id]);

  // جلب المنتجات المرتبطة
  const fetchRelatedProducts = async (currentProduct: Product) => {
    setLoadingRelated(true);
    try {
      const response = await productApi.getProducts({
        category_id: currentProduct.category?.id,
        limit: 10,
        page: 1
      });

      if (response.success && response.data.items) {
        // إزالة المنتج الحالي والمكررات
        const uniqueProducts = response.data.items
          .filter((p: Product) => p.id !== currentProduct.id)
          .filter((p: Product, index: number, self: Product[]) => 
            index === self.findIndex((t) => t.id === p.id)
          );
        setRelatedProducts(uniqueProducts.slice(0, 4));
      }
    } catch (err) {
      console.error("Failed to load related products", err);
    } finally {
      setLoadingRelated(false);
    }
  };

  // استخراج المقاسات والألوان
  const sizes = [...new Set(variants.map((v) => v.size?.name).filter(Boolean))];
  const colors = [...new Set(variants.map((v) => v.color?.name).filter(Boolean))];

  const selectedVariant = variants.find(
    (v) => v.size?.name === selectedSize && v.color?.name === selectedColor
  );

  const availableColors = selectedSize
    ? [...new Set(variants.filter((v) => v.size?.name === selectedSize).map((v) => v.color?.name).filter(Boolean))]
    : colors;

  const availableSizes = selectedColor
    ? [...new Set(variants.filter((v) => v.color?.name === selectedColor).map((v) => v.size?.name).filter(Boolean))]
    : sizes;

  useEffect(() => {
    setSelectedSize("");
    setSelectedColor("");
    setQuantity(1);
    setAddedToCart(false);
  }, [id]);

  const handleAddToCart = async () => {
    if (!selectedVariant || !product) return;

    try {
      await addToCart(
        product.id,
        selectedVariant.color?.['id']!,
        selectedVariant.size?.['id']!,
        quantity
      );
      setAddedToCart(true);
      setTimeout(() => setAddedToCart(false), 2000);
    } catch {
      // handled by context
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F9F7F4] flex items-center justify-center">
        <Loader2 className="w-10 h-10 text-[#D4A853] animate-spin" />
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-screen bg-[#F9F7F4] flex items-center justify-center px-4">
        <div className="text-center">
          <AlertCircle className="w-12 h-12 text-red-400 mx-auto mb-4" />
          <h2 className="text-xl font-serif text-[#2C1810] mb-2">Product Not Found</h2>
          <p className="text-[#8B7355] mb-6">{error || "This product does not exist."}</p>
          <Link to="/products" className="px-6 py-2 bg-[#2C1810] text-white rounded-xl hover:bg-[#3D2418] inline-block">
            Browse Products
          </Link>
        </div>
      </div>
    );
  }

  const stock = selectedVariant ? (selectedVariant.stock || 0) : 0;
  const PLACEHOLDER_IMAGE = '/images/AL-kotni.png';
  const imageSrc = product.image_url || product.image_path || PLACEHOLDER_IMAGE;

  return (
    <div className="min-h-screen bg-[#F9F7F4] pt-28">
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 text-sm text-[#8B7355] mb-6">
          <Link to="/" className="hover:text-[#D4A853] transition-colors">Home</Link>
          <span>/</span>
          <Link to="/products" className="hover:text-[#D4A853] transition-colors">Collection</Link>
          <span>/</span>
          <Link to={`/products?category=${product.category?.id}`} className="hover:text-[#D4A853] transition-colors">
            {product.category?.name || "Products"}
          </Link>
          <span>/</span>
          <span className="text-[#2C1810] font-medium truncate max-w-[150px] sm:max-w-[200px]">
            {product.name}
          </span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Image Section - same as before */}
          <div className="space-y-4">
            <div className="aspect-square rounded-2xl overflow-hidden bg-white border border-[#E8DFD0] shadow-sm">
              {imageSrc ? (
                <img
                  src={imageSrc}
                  alt={product.name}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = "/placeholder.jpg";
                  }}
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-[#F5F0E8]">
                  <ShoppingBag className="w-12 h-12 text-[#8B7355]/30" />
                </div>
              )}
            </div>
          </div>

          {/* Product Info Section - same as before */}
          <div className="space-y-5">
            <span className="inline-block px-3 py-1 bg-[#D4A853]/10 text-[#D4A853] text-xs font-medium rounded-full uppercase tracking-wider">
              {product.category?.name || "Premium Cotton"}
            </span>
            <h1 className="font-serif text-2xl sm:text-3xl md:text-4xl text-[#2C1810] leading-tight">
              {product.name}
            </h1>
            <div className="flex items-baseline gap-3">
              <span className="text-2xl sm:text-3xl font-bold text-[#2C1810]">
                ${Number(product.price).toFixed(2)}
              </span>
            </div>
            {product.description && (
              <p className="text-[#8B7355] leading-relaxed text-sm sm:text-base">
                {product.description}
              </p>
            )}
            <div className="h-px bg-[#E8DFD0]" />

            {/* Sizes */}
            {sizes.length > 0 && (
              <div>
                <label className="block text-sm font-medium text-[#2C1810] mb-2">
                  Size {selectedSize && <span className="text-[#8B7355] font-normal ml-1">— {selectedSize}</span>}
                </label>
                <div className="flex flex-wrap gap-2">
                  {sizes.map((size) => {
                    const isAvailable = availableSizes.includes(size);
                    const isSelected = selectedSize === size;
                    return (
                      <button
                        key={size}
                        onClick={() => isAvailable && setSelectedSize(size)}
                        disabled={!isAvailable}
                        className={`px-4 py-2 rounded-xl border-2 text-sm font-medium transition-all ${isSelected
                          ? "border-[#D4A853] bg-[#D4A853] text-white"
                          : isAvailable
                            ? "border-[#E8DFD0] text-[#2C1810] hover:border-[#D4A853]/50"
                            : "border-[#E8DFD0]/50 text-[#E8DFD0] cursor-not-allowed opacity-50"
                          }`}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Colors */}
            {colors.length > 0 && (
              <div>
                <label className="block text-sm font-medium text-[#2C1810] mb-2">
                  Color {selectedColor && <span className="text-[#8B7355] font-normal ml-1">— {selectedColor}</span>}
                </label>
                <div className="flex flex-wrap gap-2">
                  {colors.map((color) => {
                    const isAvailable = availableColors.includes(color);
                    const isSelected = selectedColor === color;
                    return (
                      <button
                        key={color}
                        onClick={() => isAvailable && setSelectedColor(color)}
                        disabled={!isAvailable}
                        className={`px-4 py-2 rounded-xl border-2 text-sm font-medium transition-all ${isSelected
                          ? "border-[#D4A853] bg-[#D4A853]/10 text-[#2C1810]"
                          : isAvailable
                            ? "border-[#E8DFD0] text-[#2C1810] hover:border-[#D4A853]/50"
                            : "border-[#E8DFD0]/50 text-[#E8DFD0] cursor-not-allowed opacity-50"
                          }`}
                      >
                        {color}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Stock */}
            {selectedVariant && (
              <div className="flex items-center gap-2 text-sm">
                {stock > 0 ? (
                  <>
                    <Check className="w-4 h-4 text-green-600" />
                    <span className="text-green-700">In Stock — {stock} available</span>
                  </>
                ) : (
                  <>
                    <AlertCircle className="w-4 h-4 text-red-500" />
                    <span className="text-red-600">Out of Stock</span>
                  </>
                )}
              </div>
            )}

            {/* Quantity & Add to Cart */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <div className="flex items-center border-2 border-[#E8DFD0] rounded-xl">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="px-4 py-2.5 text-[#8B7355] hover:text-[#2C1810] transition-colors">
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-12 text-center font-medium text-[#2C1810]">{quantity}</span>
                <button onClick={() => setQuantity(quantity + 1)} className="px-4 py-2.5 text-[#8B7355] hover:text-[#2C1810] transition-colors">
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button
                onClick={handleAddToCart}
                disabled={!selectedVariant || stock <= 0 || cartLoading}
                className={`flex-1 min-w-[180px] py-2.5 rounded-xl font-medium transition-all flex items-center justify-center gap-2 ${addedToCart
                  ? "bg-green-600 text-white"
                  : "bg-[#2C1810] text-white hover:bg-[#3D2418]"
                  } disabled:opacity-50 disabled:cursor-not-allowed`}
              >
                {cartLoading ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : addedToCart ? (
                  <><Check className="w-5 h-5" /> Added!</>
                ) : (
                  <><ShoppingBag className="w-5 h-5" /> Add to Cart</>
                )}
              </button>

              <button className="p-2.5 border-2 border-[#E8DFD0] rounded-xl text-[#8B7355] hover:border-red-300 hover:text-red-500 transition-all">
                <Heart className="w-5 h-5" />
              </button>
            </div>

            {product.sku && <p className="text-xs text-[#8B7355] pt-2">SKU: {product.sku}</p>}
          </div>
        </div>

        <RelatedProducts products={relatedProducts} loading={loadingRelated} />
      </div>
    </div>
  );
}