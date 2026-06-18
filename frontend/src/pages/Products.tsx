// pages/Products.tsx
import { useState, useEffect, useRef, useCallback } from "react";
import { productApi } from "../api/products";
import { Product } from "../types";
import ProductFilters, { ProductFiltersType } from "../components/product/ProductFilters";
import ProductCard from "../components/product/ProductCard";
import ActiveFilters from "../components/product/ActiveFilters";
import Pagination from "../components/product/Pagination";
import HeroSection from "../components/product/HeroSection";
import { ShoppingBag, RefreshCw, Loader2 } from "lucide-react";

export default function Products() {
  const [products, setProducts] = useState<Product[]>([]);
  const [pagination, setPagination] = useState<{
    total: number;
    page: number;
    pages: number;
  } | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  // ✅ استخدام نفس نوع ProductFiltersType
  const [filters, setFilters] = useState<ProductFiltersType>({
    page: 1,
    limit: 12,
  });
  
  // ✅ حالة منفصلة للبحث
  const [searchQuery, setSearchQuery] = useState("");
  const searchTimeoutRef = useRef<number | null>(null);
  const isFirstRender = useRef(true);

  // ✅ دالة جلب المنتجات
  const fetchProducts = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const params = {
        ...filters,
        search: searchQuery || undefined,
      };
      const response = await productApi.getProducts(params);
      if (response.success) {
        setProducts(response.data.items || []);
        setPagination(response.data.pagination);
      }
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to load products");
    } finally {
      setLoading(false);
    }
  }, [filters, searchQuery]);

  // ✅ جلب المنتجات عند تغيير الفلاتر (باستثناء البحث)
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      fetchProducts();
      return;
    }
    fetchProducts();
  }, [filters.page, filters.category_id, filters.color_id, filters.size_id]);

  // ✅ جلب المنتجات عند تغيير البحث مع Debounce
  useEffect(() => {
    if (searchTimeoutRef.current) {
      clearTimeout(searchTimeoutRef.current);
    }

    if (!searchQuery) {
      fetchProducts();
      return;
    }

    searchTimeoutRef.current = setTimeout(() => {
      fetchProducts();
    }, 500);

    return () => {
      if (searchTimeoutRef.current) {
        clearTimeout(searchTimeoutRef.current);
      }
    };
  }, [searchQuery]);

  // ✅ معالج البحث
  const handleSearch = (query: string) => {
    setSearchQuery(query);
  };

  // ✅ تطبيق الفلاتر
  const handleSetFilters = (fn: (prev: ProductFiltersType) => ProductFiltersType) => {
    setFilters(fn);
  };

  // ✅ مسح فلتر معين
  const clearFilter = (filterType: string) => {
    if (filterType === "search") {
      setSearchQuery("");
      return;
    }
    setFilters((prev) => ({
      ...prev,
      [filterType]: undefined,
      page: 1,
    }));
  };

  // ✅ مسح جميع الفلاتر
  const clearAllFilters = () => {
    setFilters({
      page: 1,
      limit: 12,
    });
    setSearchQuery("");
  };

  // ✅ الحصول على الفلاتر النشطة
  const getActiveFilters = () => {
    const active: { type: string; label: string }[] = [];
    if (filters.category_id) active.push({ type: "category_id", label: "Category" });
    if (filters.color_id) active.push({ type: "color_id", label: "Color" });
    if (filters.size_id) active.push({ type: "size_id", label: "Size" });
    if (searchQuery) active.push({ type: "search", label: `Search: ${searchQuery}` });
    return active;
  };

  // ✅ تحميل أولي
  useEffect(() => {
    fetchProducts();
  }, []);

  if (loading && products.length === 0) {
    return (
      <div className="min-h-screen bg-[#F9F7F4] flex items-center justify-center">
        <Loader2 className="w-10 h-10 text-[#D4A853] animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F9F7F4] pt-28">
      <HeroSection 
        title="Our Collection"
        description="Discover premium cotton crafted with care and exceptional attention to detail"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Filters */}
        <div className="sticky top-20 z-30 bg-[#F9F7F4] pt-4 pb-6 border-b border-[#E8DFD0]/50">
          <ProductFilters
            filters={filters}
            setFilters={handleSetFilters}  // ✅ استخدام الدالة الصحيحة
            onSearch={handleSearch}
            searchValue={searchQuery}
          />
        </div>

        {/* Active Filters */}
        <ActiveFilters 
          filters={{ ...filters, search: searchQuery }}
          onClearFilter={clearFilter}
          onClearAll={clearAllFilters}
        />

        {/* Results Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4">
          <div>
            <h2 className="font-serif text-2xl text-[#2C1810] mb-1">Premium Collection</h2>
            <p className="text-[#8B7355] text-sm">
              {pagination?.total || 0} products found
            </p>
          </div>
        </div>

        {/* Error State */}
        {error && !loading && (
          <div className="text-center py-16">
            <div className="bg-red-50 inline-flex p-4 rounded-full mb-4">
              <RefreshCw className="w-8 h-8 text-red-500" />
            </div>
            <p className="text-red-600 mb-4">{error}</p>
            <button
              onClick={fetchProducts}
              className="px-6 py-3 bg-[#2C1810] text-white rounded-xl inline-flex items-center gap-2 hover:bg-[#D4A853] transition-colors"
            >
              <RefreshCw className="w-4 h-4" /> Try Again
            </button>
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && products.length === 0 && (
          <div className="text-center py-20">
            <div className="bg-[#F5F0E8] w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
              <ShoppingBag className="w-12 h-12 text-[#D4A853]" />
            </div>
            <h3 className="text-2xl font-serif text-[#2C1810] mb-2">No products found</h3>
            <p className="text-[#8B7355] mb-6">
              Try adjusting your filters or search query.
            </p>
            <button
              onClick={clearAllFilters}
              className="px-6 py-3 border-2 border-[#2C1810] text-[#2C1810] rounded-xl hover:bg-[#2C1810] hover:text-white transition-all"
            >
              Clear all filters
            </button>
          </div>
        )}

        {/* Product Grid */}
        {!loading && !error && products.length > 0 && (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 gap-y-8">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>

            {/* Pagination */}
            {pagination && (
              <Pagination 
                currentPage={pagination.page}
                totalPages={pagination.pages}
                onPageChange={(page) => setFilters(prev => ({ ...prev, page }))}
              />
            )}
          </>
        )}
      </div>
    </div>
  );
}