// components/ActiveFilters.tsx
import { XIcon } from "lucide-react";

interface ActiveFiltersProps {
  filters: any;
  onClearFilter: (filterType: string) => void;
  onClearAll: () => void;
}

export default function ActiveFilters({ filters, onClearFilter, onClearAll }: ActiveFiltersProps) {
  const getActiveFilters = () => {
    const active: { type: string; label: string }[] = [];
    if (filters.category_id) active.push({ type: "category_id", label: "Category" });
    if (filters.color_id) active.push({ type: "color_id", label: "Color" });
    if (filters.size_id) active.push({ type: "size_id", label: "Size" });
    if (filters.search) active.push({ type: "search", label: `Search: ${filters.search}` });
    return active;
  };

  const activeFilters = getActiveFilters();
  
  if (activeFilters.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-2 mb-6 mt-6">
      {activeFilters.map((filter, idx) => (
        <span
          key={idx}
          className="inline-flex items-center gap-2 px-3 py-1.5 bg-white border border-[#E8DFD0] rounded-full text-sm text-[#2C1810]"
        >
          {filter.label}
          <button
            onClick={() => onClearFilter(filter.type)}
            className="hover:text-red-500 transition-colors"
          >
            <XIcon className="w-3.5 h-3.5" />
          </button>
        </span>
      ))}
      <button
        onClick={onClearAll}
        className="text-sm text-[#8B7355] hover:text-red-500 transition-colors px-3 py-1.5"
      >
        Clear all
      </button>
    </div>
  );
}