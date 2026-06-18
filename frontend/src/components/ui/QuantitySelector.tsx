// components/ui/QuantitySelector.tsx
import { Minus, Plus } from 'lucide-react';

interface QuantitySelectorProps {
  quantity: number;
  onIncrease: () => void;
  onDecrease: () => void;
  min?: number;
  max?: number;
  disabled?: boolean;
  isLoading?: boolean;
  className?: string;
}

export default function QuantitySelector({
  quantity,
  onIncrease,
  onDecrease,
  min = 1,
  max = Infinity,
  disabled = false,
  isLoading = false,
  className = '',
}: QuantitySelectorProps) {
  const isDecreaseDisabled = disabled || isLoading || quantity <= min;
  const isIncreaseDisabled = disabled || isLoading || quantity >= max;

  return (
    <div className={`flex items-center border border-[#E8DFD0] rounded-lg ${className}`}>
      <button
        onClick={onDecrease}
        disabled={isDecreaseDisabled}
        className="px-3 py-1.5 text-[#8B7355] hover:text-[#2C1810] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
      >
        <Minus className="w-3 h-3" />
      </button>
      <span className="w-8 text-center text-sm font-medium text-[#2C1810]">
        {quantity}
      </span>
      <button
        onClick={onIncrease}
        disabled={isIncreaseDisabled}
        className="px-3 py-1.5 text-[#8B7355] hover:text-[#2C1810] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
      >
        <Plus className="w-3 h-3" />
      </button>
    </div>
  );
}