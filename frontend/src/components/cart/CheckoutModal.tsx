// components/cart/CheckoutModal.tsx
import { X, Package, Banknote, Truck, Loader2, Check, AlertCircle } from 'lucide-react';

interface CheckoutModalProps {
  isOpen: boolean;
  isPlacingOrder: boolean;
  orderSuccess: boolean;
  orderId: number | null;
  orderError: string | null;
  items: any[];
  subtotal: number;
  shipping: number;
  total: number;
  totalItems: number;
  onClose: () => void;
  onConfirm: () => void;
}

export default function CheckoutModal({
  isOpen,
  isPlacingOrder,
  orderSuccess,
  orderId,
  orderError,
  items,
  subtotal,
  shipping,
  total,
  totalItems,
  onClose,
  onConfirm,
}: CheckoutModalProps) {
  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/50 z-50 backdrop-blur-sm animate-fadeIn"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl max-w-md w-full max-h-[90vh] overflow-y-auto animate-slideUp">
          {/* Modal Header */}
          <div className="sticky top-0 bg-white border-b border-[#E8DFD0] p-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Package className="w-5 h-5 text-[#D4A853]" />
              <h2 className="font-serif text-xl text-[#2C1810]">
                {orderSuccess ? 'Order Confirmed!' : 'Confirm Order'}
              </h2>
            </div>
            {!isPlacingOrder && !orderSuccess && (
              <button
                onClick={onClose}
                className="p-2 hover:bg-[#F5F0E8] rounded-full transition-colors"
              >
                <X className="w-5 h-5 text-[#8B7355]" />
              </button>
            )}
          </div>

          {/* Modal Content */}
          <div className="p-6">
            {orderSuccess ? (
              <SuccessContent orderId={orderId} />
            ) : (
              <OrderConfirmationContent
                items={items}
                subtotal={subtotal}
                shipping={shipping}
                total={total}
                totalItems={totalItems}
                orderError={orderError}
                isPlacingOrder={isPlacingOrder}
                onConfirm={onConfirm}
                onClose={onClose}
              />
            )}
          </div>
        </div>
      </div>
    </>
  );
}

// Sub-components for the modal
function SuccessContent({ orderId }: { orderId: number | null }) {
  return (
    <div className="text-center py-8">
      <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
        <Check className="w-8 h-8 text-green-600" />
      </div>
      <h3 className="text-xl font-serif text-[#2C1810] mb-2">Order Confirmed!</h3>
      <p className="text-[#8B7355] mb-2">
        Your order <strong>#{orderId}</strong> has been placed.
      </p>
      <p className="text-sm text-green-600">Redirecting to orders...</p>
    </div>
  );
}

function OrderConfirmationContent({
  items,
  subtotal,
  shipping,
  total,
  totalItems,
  orderError,
  isPlacingOrder,
  onConfirm,
  onClose,
}: any) {
  return (
    <>
      {/* Order Summary */}
      <div className="mb-6">
        <h3 className="font-medium text-[#2C1810] mb-3">Order Summary</h3>
        <div className="space-y-2 text-sm max-h-60 overflow-y-auto">
          {items.slice(0, 5).map((item: any) => (
            <div key={item.id} className="flex justify-between py-2 border-b border-[#E8DFD0]">
              <div>
                <p className="text-[#2C1810]">{item.product.name}</p>
                <p className="text-xs text-[#8B7355]">
                  {item.size.name} · {item.color.name} · Qty: {item.quantity}
                </p>
              </div>
              <span className="font-medium text-[#2C1810]">${item.subtotal.toFixed(2)}</span>
            </div>
          ))}
          {items.length > 5 && (
            <p className="text-xs text-[#8B7355] text-center pt-2">
              +{items.length - 5} more items
            </p>
          )}
        </div>
      </div>

      {/* Payment Method */}
      <div className="mb-6 p-4 rounded-xl border-2 border-[#D4A853] bg-[#D4A853]/5">
        <div className="flex items-center gap-2 mb-1">
          <Banknote className="w-5 h-5 text-[#2C1810]" />
          <span className="font-medium text-[#2C1810]">Cash on Delivery</span>
        </div>
        <p className="text-sm text-[#8B7355]">Pay when you receive your order</p>
      </div>

      {/* Totals */}
      <div className="space-y-2 text-sm mb-6 p-4 bg-[#F9F7F4] rounded-xl">
        <div className="flex justify-between">
          <span className="text-[#8B7355]">Subtotal ({totalItems} items)</span>
          <span className="text-[#2C1810]">${subtotal.toFixed(2)}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-[#8B7355]">Shipping</span>
          <span className="text-green-600">{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span>
        </div>
        <div className="h-px bg-[#E8DFD0] my-2" />
        <div className="flex justify-between text-lg font-bold">
          <span className="text-[#2C1810]">Total</span>
          <span className="text-[#2C1810]">${total.toFixed(2)}</span>
        </div>
      </div>

      {/* Error */}
      {orderError && (
        <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm flex items-center gap-2">
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          {orderError}
        </div>
      )}

      {/* Actions */}
      <div className="flex gap-3">
        <button
          onClick={onClose}
          disabled={isPlacingOrder}
          className="flex-1 py-3 border-2 border-[#E8DFD0] text-[#2C1810] rounded-xl hover:bg-[#F5F0E8] transition-all disabled:opacity-50"
        >
          Cancel
        </button>
        <button
          onClick={onConfirm}
          disabled={isPlacingOrder}
          className="flex-1 py-3 bg-[#2C1810] text-white rounded-xl hover:bg-[#D4A853] transition-all flex items-center justify-center gap-2 disabled:opacity-50"
        >
          {isPlacingOrder ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Processing...
            </>
          ) : (
            <>
              <Truck className="w-4 h-4" />
              Confirm Order
            </>
          )}
        </button>
      </div>
    </>
  );
}