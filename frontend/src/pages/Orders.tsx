// ============================================
// Orders Page — Order history from API
// ============================================

import { useState, useEffect } from "react";
import { Link } from "react-router";
import { useProtectedRoute } from "../hooks/useProtectedRoute";
import { orderApi, Order, OrderItem } from "../api/orders";
import {
  Package,
  CheckCircle,
  Clock,
  XCircle,
  ChevronRight,
  ShoppingBag,
  Calendar,
  Loader2,
  RefreshCw,
} from "lucide-react";

const STATUS_CONFIG: Record<
  string,
  { label: string; color: string; icon: React.ReactNode }
> = {
  pending: {
    label: "Pending",
    color: "bg-amber-100 text-amber-700",
    icon: <Clock className="w-4 h-4" />,
  },
  processing: {
    label: "Processing",
    color: "bg-blue-100 text-blue-700",
    icon: <Package className="w-4 h-4" />,
  },
  completed: {
    label: "Completed",
    color: "bg-green-100 text-green-700",
    icon: <CheckCircle className="w-4 h-4" />,
  },
  cancelled: {
    label: "Cancelled",
    color: "bg-red-100 text-red-700",
    icon: <XCircle className="w-4 h-4" />,
  },
};

export default function Orders() {
  useProtectedRoute("/login");

  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchOrders = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await orderApi.getOrders();
      if (response.success) {
        setOrders(response.data.items || []);
      } else {
        setError(response.message || "Failed to load orders");
      }
    } catch (err: any) {
      setError(
        err.response?.data?.message || "Failed to load orders"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  // Loading
  if (loading) {
    return (
      <div className="min-h-screen bg-[#F5F0E8] flex items-center justify-center">
        <Loader2 className="w-10 h-10 text-[#D4A853] animate-spin" />
      </div>
    );
  }

  // Error
  if (error) {
    return (
      <div className="min-h-screen bg-[#F5F0E8] flex items-center justify-center px-4">
        <div className="text-center">
          <XCircle className="w-12 h-12 text-red-400 mx-auto mb-4" />
          <p className="text-red-600 mb-4">{error}</p>
          <button
            onClick={fetchOrders}
            className="px-6 py-2 bg-[#2C1810] text-white rounded-xl inline-flex items-center gap-2"
          >
            <RefreshCw className="w-4 h-4" /> Retry
          </button>
        </div>
      </div>
    );
  }

  // Empty
  if (orders.length === 0) {
    return (
      <div className="min-h-screen bg-[#F5F0E8] flex items-center justify-center px-4">
        <div className="text-center">
          <ShoppingBag className="w-16 h-16 text-[#E8DFD0] mx-auto mb-4" />
          <h2 className="text-2xl font-serif text-[#2C1810] mb-2">
            No Orders Yet
          </h2>
          <p className="text-[#8B7355] mb-6">
            Your order history will appear here
          </p>
          <Link
            to="/products"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#2C1810] text-white rounded-xl hover:bg-[#3D2418]"
          >
            Start Shopping <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F5F0E8]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="font-serif text-3xl text-[#2C1810] mb-8">My Orders</h1>

        <div className="space-y-4">
          {orders.map((order) => (
            <OrderCard key={order.id} order={order} />
          ))}
        </div>
      </div>
    </div>
  );
}

function OrderCard({ order }: { order: Order }) {
  const status = STATUS_CONFIG[order.status] || STATUS_CONFIG.pending;
  const date = new Date(order.created_at).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <Link
      to={`/orders/${order.id}`}
      className="block bg-white rounded-2xl border border-[#E8DFD0] overflow-hidden hover:shadow-md transition-shadow"
    >
      {/* Header */}
      <div className="p-4 sm:p-6 flex flex-wrap items-center justify-between gap-4 border-b border-[#E8DFD0]">
        <div className="flex items-center gap-4">
          <div>
            <p className="text-sm font-medium text-[#2C1810]">
              Order 
            </p>
            <p className="text-xs text-[#8B7355] flex items-center gap-1 mt-0.5">
              <Calendar className="w-3 h-3" /> {date}
            </p>
          </div>
        </div>
        <div
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium ${status.color}`}
        >
          {status.icon}
          {status.label}
        </div>
      </div>

      {/* Footer */}
      <div className="p-4 sm:p-6 bg-[#F5F0E8]/50 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm text-[#8B7355]">
            Payment: {order.payment_method.toUpperCase()}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="text-right">
            <p className="text-sm text-[#8B7355]">Total</p>
            <p className="text-xl font-bold text-[#2C1810]">
              ${order.total_amount.toFixed(2)}
            </p>
          </div>
          <ChevronRight className="w-5 h-5 text-[#8B7355]" />
        </div>
      </div>
    </Link>
  );
}