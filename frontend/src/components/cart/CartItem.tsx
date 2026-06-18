// components/cart/CartItem.tsx
import { Link } from 'react-router-dom';
import { Trash2 } from 'lucide-react';
import QuantitySelector from '../ui/QuantitySelector';
import type { CartItem as CartItemType } from '../../context/CartContext';

const PLACEHOLDER_IMAGE = '/images/AL-kotni.png';

interface CartItemProps {
  item: CartItemType;
  onUpdateQuantity: (itemId: number, quantity: number) => void;
  onRemove: (itemId: number) => void;
  isLoading?: boolean;
}

export default function CartItem({ 
  item, 
  onUpdateQuantity, 
  onRemove, 
  isLoading = false 
}: CartItemProps) {
  // ✅ استخدام image_url أو image_path
  const imageSrc = item.product?.image_url || item.product?.image_path || PLACEHOLDER_IMAGE;
  
  // ✅ استخدام hex أو لون افتراضي
  const colorHex = item.color?.hex || '#CCCCCC';

  // ✅ المخزون
  const maxStock = item.stock_quantity || 99;

  const handleDecrease = () => {
    if (item.quantity > 1) {
      onUpdateQuantity(item.id, item.quantity - 1);
    }
  };

  const handleIncrease = () => {
    if (item.quantity < maxStock) {
      onUpdateQuantity(item.id, item.quantity + 1);
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-[#E8DFD0] p-4 flex gap-4 hover:shadow-md transition-shadow">
      {/* Product Image */}
      <Link 
        to={`/products/${item.product.id}`} 
        className="w-24 h-24 flex-shrink-0 rounded-xl overflow-hidden bg-[#F5F0E8]"
      >
        <img
          src={imageSrc}
          alt={item.product.name}
          className="w-full h-full object-cover"
          onError={(e) => {
            (e.target as HTMLImageElement).src = PLACEHOLDER_IMAGE;
          }}
        />
      </Link>

      {/* Product Details */}
      <div className="flex-1 min-w-0">
        <Link to={`/products/${item.product.id}`}>
          <h3 className="font-serif text-lg text-[#2C1810] hover:text-[#D4A853] transition-colors truncate">
            {item.product.name}
          </h3>
        </Link>
        
        <div className="flex flex-wrap items-center gap-3 mt-1">
          <p className="text-sm text-[#8B7355]">
            Size: {item.size.name}
          </p>
          
          <div className="flex items-center gap-1.5 text-sm text-[#8B7355]">
            <span>Color:</span>
            <span 
              className="w-4 h-4 rounded-full border border-[#E8DFD0] inline-block flex-shrink-0"
              style={{ backgroundColor: colorHex }}
            />
            <span>{item.color.name}</span>
          </div>
          
          {maxStock < 10 && maxStock > 0 && (
            <span className="text-xs text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full">
              Only {maxStock} left
            </span>
          )}
        </div>

        <div className="flex items-center justify-between mt-3">
          <QuantitySelector
            quantity={item.quantity}
            onDecrease={handleDecrease}
            onIncrease={handleIncrease}
            disabled={isLoading || maxStock === 0}
            max={maxStock}
          />

          <div className="flex items-center gap-4">
            <span className="font-bold text-[#2C1810]">
              ${item.subtotal.toFixed(2)}
            </span>
            <button
              onClick={() => onRemove(item.id)}
              disabled={isLoading}
              className="p-2 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all disabled:opacity-50"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}