import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router";
import { useProtectedRoute } from "../hooks/useProtectedRoute";
import { orderApi, Order, OrderItem } from "../api/orders";
import {
  Package,
  ArrowLeft,
  Loader2,
  RefreshCw,
  XCircle,
} from "lucide-react";

export default function OrderDetail(): import("react/jsx-runtime").JSX.Element {
  useProtectedRoute("/login");
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [order, setOrder] = useState<Order | null>(null);
  const [items, setItems] = useState<OrderItem[]>([]);
  const [summary, setSummary] = useState<{
    items_count: number;
    total_amount: number;
  } | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchOrder = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await orderApi.getOrderById(Number(id));
      if (response.success) {
        setOrder(response.data.order);
        setItems(response.data.items);
        setSummary(response.data.summary);
      } else {
        setError("Order not found");
      }
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to load order");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (id) fetchOrder();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F5F0E8] flex items-center justify-center">
        <Loader2 className="w-10 h-10 text-[#D4A853] animate-spin" />
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className="min-h-screen bg-[#F5F0E8] flex items-center justify-center px-4">
        <div className="text-center">
          <XCircle className="w-12 h-12 text-red-400 mx-auto mb-4" />
          <p className="text-red-600 mb-4">{error || "Order not found"}</p>
          <button
            onClick={fetchOrder}
            className="px-6 py-2 bg-[#2C1810] text-white rounded-xl inline-flex items-center gap-2"
          >
            <RefreshCw className="w-4 h-4" /> Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F5F0E8]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <button
          onClick={() => navigate("/orders")}
          className="flex items-center gap-2 text-[#8B7355] hover:text-[#2C1810] mb-6"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Orders
        </button>

        <h1 className="font-serif text-3xl text-[#2C1810] mb-2">
          Order
        </h1>
        <p className="text-[#8B7355] mb-6">
          Status: <span className="font-medium capitalize">{order.status}</span>
        </p>

        {/* Items */}
        <div className="bg-white rounded-2xl border border-[#E8DFD0] p-6 mb-6">
          <h2 className="font-serif text-xl text-[#2C1810] mb-4">Items</h2>
          <div className="space-y-3">
            {items.map((item, index) => (
              <div
                key={index}
                className="flex justify-between py-3 border-b border-[#E8DFD0] last:border-0"
              >
                <div>
                  <p className="font-medium text-[#2C1810]">{item.product_name}</p>
                  <p className="text-sm text-[#8B7355]">
                    {item.color_name} · {item.size_name} · Qty: {item.quantity}
                  </p>
                </div>
                <p className="font-medium text-[#2C1810]">
                  ${item.subtotal.toFixed(2)}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Summary */}
        {summary && (
          <div className="bg-white rounded-2xl border border-[#E8DFD0] p-6">
            <h2 className="font-serif text-xl text-[#2C1810] mb-4">Summary</h2>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-[#8B7355]">Items</span>
                <span className="text-[#2C1810]">{summary.items_count}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#8B7355]">Payment Method</span>
                <span className="text-[#2C1810] uppercase">
                  {order.payment_method}
                </span>
              </div>
              <div className="h-px bg-[#E8DFD0] my-2" />
              <div className="flex justify-between text-lg font-bold">
                <span className="text-[#2C1810]">Total</span>
                <span className="text-[#2C1810]">
                  ${order.total_amount.toFixed(2)}
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}