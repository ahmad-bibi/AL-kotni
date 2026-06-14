// ============================================
// Products Listing Page — Browse all products with filters
// Features: Category tabs, search, price range, sort, pagination-ready
// ============================================

import React, { useState, useCallback, useRef } from 'react';
import { Link } from 'react-router';
import { useApi } from '../hooks/useApi';
import { productApi } from '../api/products';
import { useCart } from '../context/CartContext';
import type { Product, ProductFilters } from '../types';
import { Search, ShoppingBag, Filter, ChevronDown, Star, SlidersHorizontal } from 'lucide-react';

const CATEGORIES = ['All', 'Men', 'Women', 'Kids'];
const SORT_OPTIONS = [
  { value: 'popular', label: 'Most Popular' },
  { value: 'newest', label: 'Newest' },
  { value: 'price_asc', label: 'Price: Low to High' },
  { value: 'price_desc', label: 'Price: High to Low' },
];

export default function Products() {
  const [filters, setFilters] = useState<ProductFilters>({
    page: 1,
    per_page: 12,
    sort: 'popular',
  });
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const { addToCart } = useCart();

  // دالة مستقرة لا تتغير كل render
  const filtersRef = useRef({ filters, searchQuery });
  filtersRef.current = { filters, searchQuery };

  const fetchProducts = useCallback(() => {
    const { filters: f, searchQuery: q } = filtersRef.current;
    const params: any = { ...f };
    if (q.trim()) params.search = q;
    if (params.category === 'All') delete params.category;
    return productApi.getProducts(params);
  }, []);

  const { data: response, loading, error } = useApi(fetchProducts, { immediate: true });

  // استخراج البيانات
  const productsList: Product[] = response?.data?.items || [];
  const pagination = response?.data?.pagination;

  const handleCategoryChange = (cat: string) => {
    setFilters((prev) => ({
      ...prev,
      category: cat === 'All' ? undefined : cat,
      page: 1,
    }));
  };

  const handleSortChange = (sort: string) => {
    setFilters((prev) => ({ ...prev, sort: sort as ProductFilters['sort'], page: 1 }));
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setFilters((prev) => ({ ...prev, page: 1 }));
  };

  return (
    <div className="min-h-screen bg-[#F5F0E8] pt-20">
      {/* Header */}
      <div className="bg-white/50 backdrop-blur-sm border-b border-[#E8DFD0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="font-serif text-3xl md:text-4xl text-[#2C1810] mb-2">Our Collection</h1>
          <p className="text-[#8B7355]">Discover premium cotton crafted with care</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Search & Filter Bar */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <form onSubmit={handleSearch} className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#8B7355]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products..."
              className="w-full pl-12 pr-4 py-3 bg-white border border-[#E8DFD0] rounded-xl text-[#2C1810] focus:outline-none focus:ring-2 focus:ring-[#D4A853]/50 focus:border-[#D4A853] transition-all"
            />
          </form>

          <div className="relative">
            <select
              value={filters.sort}
              onChange={(e) => handleSortChange(e.target.value)}
              className="appearance-none pl-4 pr-10 py-3 bg-white border border-[#E8DFD0] rounded-xl text-[#2C1810] focus:outline-none focus:ring-2 focus:ring-[#D4A853]/50 cursor-pointer"
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8B7355] pointer-events-none" />
          </div>

          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`flex items-center gap-2 px-4 py-3 rounded-xl border transition-all ${showFilters
                ? 'border-[#D4A853] bg-[#D4A853]/10 text-[#2C1810]'
                : 'border-[#E8DFD0] bg-white text-[#8B7355] hover:border-[#D4A853]/50'
              }`}
          >
            <SlidersHorizontal className="w-4 h-4" /> Filters
          </button>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap gap-2 mb-6">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => handleCategoryChange(cat)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${(cat === 'All' && !filters.category) || filters.category === cat
                  ? 'bg-[#2C1810] text-white'
                  : 'bg-white text-[#8B7355] hover:bg-[#E8DFD0]'
                }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Advanced Filters */}
        {showFilters && (
          <div className="bg-white rounded-xl border border-[#E8DFD0] p-6 mb-6 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-[#2C1810] mb-2">Min Price</label>
                <input
                  type="number"
                  placeholder="0"
                  value={filters.min_price || ''}
                  onChange={(e) =>
                    setFilters((prev) => ({ ...prev, min_price: e.target.value ? Number(e.target.value) : undefined }))
                  }
                  className="w-full px-4 py-2 bg-[#F5F0E8] border border-[#E8DFD0] rounded-lg text-[#2C1810] focus:outline-none focus:ring-2 focus:ring-[#D4A853]/50"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#2C1810] mb-2">Max Price</label>
                <input
                  type="number"
                  placeholder="500"
                  value={filters.max_price || ''}
                  onChange={(e) =>
                    setFilters((prev) => ({ ...prev, max_price: e.target.value ? Number(e.target.value) : undefined }))
                  }
                  className="w-full px-4 py-2 bg-[#F5F0E8] border border-[#E8DFD0] rounded-lg text-[#2C1810] focus:outline-none focus:ring-2 focus:ring-[#D4A853]/50"
                />
              </div>
              <div className="flex items-end">
                <button
                  onClick={() => setFilters({ page: 1, per_page: 12, sort: 'popular' })}
                  className="w-full py-2 border border-[#E8DFD0] rounded-lg text-[#8B7355] hover:bg-[#F5F0E8] transition-all"
                >
                  Reset Filters
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Loading */}
        {loading && (
          <div className="flex justify-center py-12">
            <div className="w-10 h-10 border-3 border-[#D4A853]/30 border-t-[#D4A853] rounded-full animate-spin" />
          </div>
        )}

        {/* Error */}
        {error && !loading && (
          <div className="text-center py-12">
            <p className="text-red-600 mb-4">{error}</p>
            <button
              onClick={() => window.location.reload()}
              className="px-6 py-2 bg-[#2C1810] text-white rounded-xl hover:bg-[#3D2418]"
            >
              Retry
            </button>
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && productsList.length === 0 && (
          <div className="text-center py-16">
            <Filter className="w-12 h-12 text-[#E8DFD0] mx-auto mb-4" />
            <h3 className="text-xl font-serif text-[#2C1810] mb-2">No products found</h3>
            <p className="text-[#8B7355]">Try adjusting your filters or search query.</p>
          </div>
        )}

        {/* Product Grid */}
        {!loading && !error && productsList.length > 0 && (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {productsList.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>

            {pagination && (
              <div className="mt-8 text-center text-sm text-[#8B7355]">
                Showing {productsList.length} of {pagination.total} products
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

// ─── Product Card Component ─────────────────
function ProductCard({ product }: { product: Product }) {
  const [imageLoaded, setImageLoaded] = useState(false);

  const imageUrl = product.images?.[0] || product.image_path || '';
  const categoryName = product.category_name || product.category?.name || '';
  const discount = product.original_price
    ? Math.round(((product.original_price - product.price) / product.original_price) * 100)
    : 0;

  return (
    <div className="group bg-white rounded-2xl overflow-hidden border border-[#E8DFD0] hover:shadow-xl transition-all duration-300">
      <Link to={`/products/${product.id}`} className="block relative aspect-[4/5] overflow-hidden bg-[#F5F0E8]">
        {!imageLoaded && (
          <div className="absolute inset-0 bg-[#E8DFD0] animate-pulse" />
        )}
        <img
          src={imageUrl}
          alt={product.name}
          onLoad={() => setImageLoaded(true)}
          onError={(e) => {
            (e.target as HTMLImageElement).src = '/placeholder.jpg';
          }}
          className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 ${imageLoaded ? 'opacity-100' : 'opacity-0'
            }`}
        />
        {discount > 0 && (
          <span className="absolute top-3 left-3 px-2 py-1 bg-red-500 text-white text-xs font-bold rounded-lg">
            -{discount}%
          </span>
        )}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 flex items-end justify-center pb-4 opacity-0 group-hover:opacity-100">
          <span className="px-6 py-2 bg-white text-[#2C1810] rounded-full text-sm font-medium shadow-lg">
            View Details
          </span>
        </div>
      </Link>

      <div className="p-4">
        {categoryName && (
          <span className="text-xs text-[#D4A853] font-medium uppercase tracking-wider">
            {categoryName}
          </span>
        )}
        <Link to={`/products/${product.id}`}>
          <h3 className="font-serif text-lg text-[#2C1810] mt-1 mb-2 hover:text-[#D4A853] transition-colors line-clamp-1">
            {product.name}
          </h3>
        </Link>

        {(product.rating || product.review_count) && (
          <div className="flex items-center gap-1 mb-2">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-3 h-3 ${i < Math.floor(product.rating || 0)
                    ? 'text-[#D4A853] fill-[#D4A853]'
                    : 'text-[#E8DFD0]'
                  }`}
              />
            ))}
            {product.review_count && (
              <span className="text-xs text-[#8B7355]">({product.review_count})</span>
            )}
          </div>
        )}

        <div className="flex items-baseline justify-between">
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-bold text-[#2C1810]">
              ${Number(product.price).toFixed(2)}
            </span>
            {product.original_price && (
              <span className="text-sm text-[#8B7355] line-through">
                ${Number(product.original_price).toFixed(2)}
              </span>
            )}
          </div>
          <Link
            to={`/products/${product.id}`}
            className="p-2 bg-[#F5F0E8] rounded-lg text-[#2C1810] hover:bg-[#D4A853] hover:text-white transition-all"
          >
            <ShoppingBag className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}