// components/product/ProductFilters.tsx
import { useState, useEffect, useRef } from "react";
import { Search, X, SlidersHorizontal, Check, Filter } from "lucide-react";

const CATEGORIES = [
  { id: undefined, name: "All" },
  { id: 1, name: "Men" },
  { id: 2, name: "Women" },
  { id: 3, name: "Kids" },
];

const COLORS = [
  { id: undefined, name: "All", hex: null },
  { id: 1, name: "Black", hex: "#1A1A1A" },
  { id: 2, name: "White", hex: "#FFFFFF" },
  { id: 3, name: "Red", hex: "#DC2626" },
  { id: 4, name: "Blue", hex: "#2563EB" },
  { id: 5, name: "Beige", hex: "#F5E6D3" },
  { id: 6, name: "Navy", hex: "#1E3A5F" },
];

const SIZES = [
  { id: undefined, name: "All" },
  { id: 1, name: "XS" },
  { id: 2, name: "S" },
  { id: 3, name: "M" },
  { id: 4, name: "L" },
  { id: 5, name: "XL" },
  { id: 6, name: "XXL" },
];

export interface ProductFiltersType {
  page: number;
  limit: number;
  search?: string;
  category_id?: number;
  color_id?: number;
  size_id?: number;
}

interface ProductFiltersProps {
  filters: ProductFiltersType;
  setFilters: (fn: (prev: ProductFiltersType) => ProductFiltersType) => void;
  onSearch: (query: string) => void;
  searchValue?: string;
}

export default function ProductFilters({
  filters,
  setFilters,
  onSearch,
  searchValue = "",
}: ProductFiltersProps) {
  // ✅ استخدام state محلي للبحث (هذا هو الحل)
  const [localSearch, setLocalSearch] = useState(searchValue);
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);
  
  // ✅ ref لتتبع ما إذا كان المستخدم يكتب
  const isTypingRef = useRef(false);
  const searchTimeoutRef = useRef<number | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // ✅ مزامنة localSearch مع searchValue من الخارج (عند مسح البحث من الخارج)
  useEffect(() => {
    if (!isTypingRef.current) {
      setLocalSearch(searchValue);
    }
  }, [searchValue]);

  // ✅ استعادة التركيز عند إعادة التصيير
  useEffect(() => {
    if (inputRef.current && isTypingRef.current) {
      inputRef.current.focus();
    }
  });

  // ✅ معالجة تغيير النص - التحديث فوري محلياً
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    
    // ✅ تحديث القيمة محلياً فوراً
    setLocalSearch(value);
    isTypingRef.current = true;

    // ✅ إلغاء الـ timeout السابق
    if (searchTimeoutRef.current) {
      clearTimeout(searchTimeoutRef.current);
    }

    // ✅ تأخير البحث الفعلي حتى يتوقف المستخدم عن الكتابة
    searchTimeoutRef.current = setTimeout(() => {
      isTypingRef.current = false;
      onSearch(value);
    }, 1000);
  };

  // ✅ البحث عند الضغط على Enter
  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchTimeoutRef.current) {
      clearTimeout(searchTimeoutRef.current);
    }
    isTypingRef.current = false;
    onSearch(localSearch);
    if (window.innerWidth < 1024) {
      setIsMobileFiltersOpen(false);
    }
  };

  // ✅ البحث عند الضغط على زر البحث
  const handleSearchClick = () => {
    if (searchTimeoutRef.current) {
      clearTimeout(searchTimeoutRef.current);
    }
    isTypingRef.current = false;
    onSearch(localSearch);
    if (window.innerWidth < 1024) {
      setIsMobileFiltersOpen(false);
    }
  };

  // ✅ مسح البحث
  const clearSearch = () => {
    setLocalSearch("");
    isTypingRef.current = false;
    onSearch("");
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };

  const activeFiltersCount = [
    filters.category_id,
    filters.color_id,
    filters.size_id,
  ].filter(Boolean).length;

  const applyFilter = (updates: Partial<ProductFiltersType>) => {
    setFilters((prev) => ({ ...prev, ...updates, page: 1 }));
    if (window.innerWidth < 1024) {
      setIsMobileFiltersOpen(false);
    }
  };

  const clearAllFilters = () => {
    setFilters(() => ({
      page: 1,
      limit: 12,
    }));
    setLocalSearch("");
    isTypingRef.current = false;
    onSearch("");
    if (window.innerWidth < 1024) {
      setIsMobileFiltersOpen(false);
    }
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };

  // Desktop Filters Content
  const DesktopFilters = () => (
    <div className="hidden lg:flex lg:items-center lg:justify-between gap-6">
      {/* Search Bar */}
      <div className="lg:w-80 flex gap-2">
        <form onSubmit={handleSearchSubmit} className="flex-1 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8B7355]" />
          <input
            ref={inputRef}
            type="text"
            value={localSearch}
            onChange={handleSearchChange}
            placeholder="Search products..."
            className="w-full pl-11 pr-10 py-2.5 bg-white border border-[#E8DFD0] rounded-2xl text-[#2C1810] placeholder-[#8B7355]/50 focus:outline-none focus:ring-4 focus:ring-[#D4A853]/15 focus:border-[#D4A853] transition-all text-sm"
          />
          {localSearch && (
            <button
              type="button"
              onClick={clearSearch}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full hover:bg-[#F5F0E8] text-[#8B7355]"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </form>
        <button
          type="button"
          onClick={handleSearchClick}
          className="px-4 py-2.5 bg-[#2C1810] text-white rounded-2xl hover:bg-[#D4A853] transition-all text-sm font-medium whitespace-nowrap"
        >
          Search
        </button>
      </div>

      {/* Categories */}
      <div className="flex gap-1 overflow-x-auto pb-2 scrollbar-hide">
        {CATEGORIES.map((cat) => {
          const isSelected = cat.id === undefined ? !filters.category_id : filters.category_id === cat.id;
          return (
            <button
              key={cat.id ?? "all-cat"}
              onClick={() => applyFilter({ category_id: cat.id })}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap ${
                isSelected
                  ? "bg-[#2C1810] text-white shadow-md"
                  : "bg-white text-[#8B7355] hover:bg-[#F5F0E8] border border-[#E8DFD0]"
              }`}
            >
              {cat.name}
            </button>
          );
        })}
      </div>

      {/* Colors Dropdown */}
      <div className="relative group">
        <button className="flex items-center gap-2 px-4 py-2 bg-white border border-[#E8DFD0] rounded-xl text-sm text-[#2C1810] hover:border-[#D4A853] transition-all">
          <span className="w-3 h-3 rounded-full bg-gradient-to-r from-[#1A1A1A] to-[#2563EB]" />
          Colors
          {filters.color_id && <span className="text-[#D4A853] ml-1">•</span>}
        </button>
        <div className="absolute top-full left-0 mt-2 w-64 bg-white rounded-2xl shadow-xl border border-[#E8DFD0] opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-20">
          <div className="p-3 space-y-1">
            {COLORS.map((color) => {
              const isSelected = color.id === undefined ? !filters.color_id : filters.color_id === color.id;
              return (
                <button
                  key={color.id ?? "all-colors"}
                  onClick={() => applyFilter({ color_id: color.id })}
                  className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-sm transition-all ${
                    isSelected ? "bg-[#F5F0E8] text-[#2C1810]" : "text-[#8B7355] hover:bg-[#F5F0E8]"
                  }`}
                >
                  {color.hex ? (
                    <span className="w-5 h-5 rounded-full border border-[#E8DFD0]" style={{ backgroundColor: color.hex }} />
                  ) : (
                    <span className="w-5 h-5 rounded-full bg-gradient-to-r from-gray-300 to-gray-400" />
                  )}
                  <span className="flex-1 text-left">{color.name}</span>
                  {isSelected && <Check className="w-4 h-4 text-[#D4A853]" />}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Sizes Dropdown */}
      <div className="relative group">
        <button className="flex items-center gap-2 px-4 py-2 bg-white border border-[#E8DFD0] rounded-xl text-sm text-[#2C1810] hover:border-[#D4A853] transition-all">
          <Filter className="w-3.5 h-3.5" />
          Sizes
          {filters.size_id && <span className="text-[#D4A853] ml-1">•</span>}
        </button>
        <div className="absolute top-full left-0 mt-2 w-48 bg-white rounded-2xl shadow-xl border border-[#E8DFD0] opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-20">
          <div className="p-3">
            <div className="grid grid-cols-3 gap-2">
              {SIZES.map((size) => {
                const isSelected = size.id === undefined ? !filters.size_id : filters.size_id === size.id;
                return (
                  <button
                    key={size.id ?? "all-sizes"}
                    onClick={() => applyFilter({ size_id: size.id })}
                    className={`py-2 rounded-lg text-sm font-medium transition-all ${
                      isSelected
                        ? "bg-[#2C1810] text-white"
                        : "bg-[#F5F0E8] text-[#8B7355] hover:bg-[#E8DFD0]"
                    }`}
                  >
                    {size.name}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  // Mobile Filters Modal
  const MobileFiltersModal = () => (
    <>
      {isMobileFiltersOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setIsMobileFiltersOpen(false)}
        />
      )}

      <div className={`fixed inset-y-0 right-0 w-full max-w-sm bg-white shadow-2xl z-50 transform transition-transform duration-300 lg:hidden ${
        isMobileFiltersOpen ? "translate-x-0" : "translate-x-full"
      }`}>
        <div className="sticky top-0 bg-white border-b border-[#E8DFD0] p-4 flex items-center justify-between">
          <div>
            <h3 className="font-serif text-xl text-[#2C1810]">Filters</h3>
            {activeFiltersCount > 0 && (
              <p className="text-xs text-[#8B7355] mt-1">
                {activeFiltersCount} active {activeFiltersCount === 1 ? "filter" : "filters"}
              </p>
            )}
          </div>
          <button
            onClick={() => setIsMobileFiltersOpen(false)}
            className="p-2 hover:bg-[#F5F0E8] rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="overflow-y-auto h-[calc(100vh-73px)] p-4 space-y-6">
          {/* Search */}
          <div>
            <label className="block text-sm font-medium text-[#2C1810] mb-2">Search</label>
            <div className="flex gap-2">
              <form onSubmit={handleSearchSubmit} className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8B7355]" />
                <input
                  type="text"
                  value={localSearch}
                  onChange={handleSearchChange}
                  placeholder="Search products..."
                  className="w-full pl-9 pr-8 py-2.5 bg-[#F5F0E8] border border-[#E8DFD0] rounded-xl text-[#2C1810] placeholder-[#8B7355]/50 focus:outline-none focus:ring-2 focus:ring-[#D4A853] text-sm"
                />
                {localSearch && (
                  <button
                    type="button"
                    onClick={clearSearch}
                    className="absolute right-2 top-1/2 -translate-y-1/2 p-1"
                  >
                    <X className="w-4 h-4 text-[#8B7355]" />
                  </button>
                )}
              </form>
              <button
                type="button"
                onClick={handleSearchClick}
                className="px-4 py-2.5 bg-[#2C1810] text-white rounded-xl hover:bg-[#D4A853] transition-all text-sm font-medium"
              >
                <Search className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Categories */}
          <div>
            <label className="block text-sm font-medium text-[#2C1810] mb-2">Categories</label>
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => {
                const isSelected = cat.id === undefined ? !filters.category_id : filters.category_id === cat.id;
                return (
                  <button
                    key={cat.id ?? "all-cat"}
                    onClick={() => applyFilter({ category_id: cat.id })}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                      isSelected
                        ? "bg-[#2C1810] text-white"
                        : "bg-[#F5F0E8] text-[#8B7355] hover:bg-[#E8DFD0]"
                    }`}
                  >
                    {cat.name}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Colors */}
          <div>
            <label className="block text-sm font-medium text-[#2C1810] mb-2">Colors</label>
            <div className="grid grid-cols-2 gap-2">
              {COLORS.map((color) => {
                const isSelected = color.id === undefined ? !filters.color_id : filters.color_id === color.id;
                return (
                  <button
                    key={color.id ?? "all-colors"}
                    onClick={() => applyFilter({ color_id: color.id })}
                    className={`flex items-center gap-3 px-3 py-2 rounded-xl text-sm transition-all ${
                      isSelected
                        ? "bg-[#2C1810] text-white"
                        : "bg-[#F5F0E8] text-[#8B7355] hover:bg-[#E8DFD0]"
                    }`}
                  >
                    {color.hex ? (
                      <span className="w-5 h-5 rounded-full border" style={{ backgroundColor: color.hex }} />
                    ) : (
                      <span className="w-5 h-5 rounded-full bg-gradient-to-r from-gray-300 to-gray-400" />
                    )}
                    <span className="flex-1 text-left">{color.name}</span>
                    {isSelected && <Check className="w-4 h-4" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Sizes */}
          <div>
            <label className="block text-sm font-medium text-[#2C1810] mb-2">Sizes</label>
            <div className="grid grid-cols-4 gap-2">
              {SIZES.map((size) => {
                const isSelected = size.id === undefined ? !filters.size_id : filters.size_id === size.id;
                return (
                  <button
                    key={size.id ?? "all-sizes"}
                    onClick={() => applyFilter({ size_id: size.id })}
                    className={`py-2 rounded-xl text-sm font-medium transition-all ${
                      isSelected
                        ? "bg-[#2C1810] text-white"
                        : "bg-[#F5F0E8] text-[#8B7355] hover:bg-[#E8DFD0]"
                    }`}
                  >
                    {size.name}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="pt-4 border-t border-[#E8DFD0] space-y-3">
            {activeFiltersCount > 0 && (
              <button
                onClick={clearAllFilters}
                className="w-full py-3 border border-red-300 text-red-600 rounded-xl hover:bg-red-50 transition-colors font-medium"
              >
                Clear all filters ({activeFiltersCount})
              </button>
            )}
            <button
              onClick={() => setIsMobileFiltersOpen(false)}
              className="w-full py-3 bg-[#2C1810] text-white rounded-xl hover:bg-[#D4A853] transition-colors font-medium"
            >
              Apply Filters
            </button>
          </div>
        </div>
      </div>
    </>
  );

  return (
    <>
      <div className="lg:hidden mb-4">
        <button
          onClick={() => setIsMobileFiltersOpen(true)}
          className="w-full flex items-center justify-between px-4 py-3 bg-white border border-[#E8DFD0] rounded-xl hover:border-[#D4A853] transition-all"
        >
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="w-4 h-4 text-[#2C1810]" />
            <span className="text-[#2C1810] font-medium">Filters</span>
          </div>
          {activeFiltersCount > 0 && (
            <span className="bg-[#D4A853] text-white text-xs font-medium rounded-full w-5 h-5 flex items-center justify-center">
              {activeFiltersCount}
            </span>
          )}
        </button>
      </div>

      <DesktopFilters />
      <MobileFiltersModal />
    </>
  );
}