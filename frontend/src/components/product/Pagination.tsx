// components/Pagination.tsx
import { ChevronLeft, ChevronRight } from "lucide-react";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export default function Pagination({ currentPage, totalPages, onPageChange }: PaginationProps) {
  if (totalPages <= 1) return null;

  const getPageNumbers = () => {
    const pages: number[] = [];
    
    if (totalPages <= 5) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else if (currentPage <= 3) {
      for (let i = 1; i <= 5; i++) pages.push(i);
    } else if (currentPage >= totalPages - 2) {
      for (let i = totalPages - 4; i <= totalPages; i++) pages.push(i);
    } else {
      for (let i = currentPage - 2; i <= currentPage + 2; i++) pages.push(i);
    }
    
    return pages;
  };

  return (
    <div className="flex justify-center items-center gap-2 mt-12 pt-8 border-t border-[#E8DFD0]">
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="p-2 rounded-xl border border-[#E8DFD0] hover:border-[#D4A853] disabled:opacity-50 disabled:cursor-not-allowed transition-all"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>

      <div className="flex gap-2">
        {getPageNumbers().map((pageNum) => (
          <button
            key={pageNum}
            onClick={() => onPageChange(pageNum)}
            className={`min-w-[40px] h-10 px-3 rounded-xl text-sm font-medium transition-all ${
              pageNum === currentPage
                ? "bg-[#2C1810] text-white shadow-lg"
                : "bg-white text-[#8B7355] hover:bg-[#F5F0E8] border border-[#E8DFD0]"
            }`}
          >
            {pageNum}
          </button>
        ))}

        {totalPages > 5 && currentPage < totalPages - 2 && (
          <>
            <span className="px-2 text-[#8B7355]">...</span>
            <button
              onClick={() => onPageChange(totalPages)}
              className="min-w-[40px] h-10 px-3 rounded-xl text-sm font-medium bg-white text-[#8B7355] hover:bg-[#F5F0E8] border border-[#E8DFD0]"
            >
              {totalPages}
            </button>
          </>
        )}
      </div>

      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="p-2 rounded-xl border border-[#E8DFD0] hover:border-[#D4A853] disabled:opacity-50 disabled:cursor-not-allowed transition-all"
      >
        <ChevronRight className="w-5 h-5" />
      </button>
    </div>
  );
}