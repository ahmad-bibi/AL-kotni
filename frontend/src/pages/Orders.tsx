// ============================================
// Orders Page — Premium Design (Fixed)
// ============================================

import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useProtectedRoute } from "../hooks/useProtectedRoute";
import { orderApi } from "../api/orders";
import type { Order } from "../types";  // ✅ استيراد نوع Order من types
import {
  Package,
  CheckCircle,
  Clock,
  XCircle,
  ChevronRight,
  ShoppingBag,
  Calendar,
  RefreshCw,
  Truck,
  CreditCard,
  MapPin,
  Circle,
  TrendingUp,
} from "lucide-react";

// تعريف STATUS_CONFIG
const STATUS_CONFIG: Record<
  string,
  { label: string; color: string; bgColor: string; borderColor: string; icon: React.ReactNode }
> = {
  pending: {
    label: "Pending",
    color: "text-amber-700",
    bgColor: "bg-amber-50",
    borderColor: "border-amber-200",
    icon: <Clock className="w-4 h-4" />,
  },
  processing: {
    label: "Processing",
    color: "text-blue-700",
    bgColor: "bg-blue-50",
    borderColor: "border-blue-200",
    icon: <Package className="w-4 h-4" />,
  },
  completed: {
    label: "Completed",
    color: "text-green-700",
    bgColor: "bg-green-50",
    borderColor: "border-green-200",
    icon: <CheckCircle className="w-4 h-4" />,
  },
  shipped: {  //  إضافة status shipped
    label: "Shipped",
    color: "text-purple-700",
    bgColor: "bg-purple-50",
    borderColor: "border-purple-200",
    icon: <Truck className="w-4 h-4" />,
  },
  cancelled: {
    label: "Cancelled",
    color: "text-red-700",
    bgColor: "bg-red-50",
    borderColor: "border-red-200",
    icon: <XCircle className="w-4 h-4" />,
  },
  delivered: {  //  إضافة status delivered
    label: "Delivered",
    color: "text-green-700",
    bgColor: "bg-green-50",
    borderColor: "border-green-200",
    icon: <CheckCircle className="w-4 h-4" />,
  },
};

export default function Orders() {
  useProtectedRoute("/login");
  
  // ✅ تصحيح نوع orders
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
      setError(err.response?.data?.message || "Failed to load orders");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  // Calculate statistics
  const stats = {
    total: orders.length,
    completed: orders.filter(o => o.status === "completed" || o.status === "delivered").length,
    pending: orders.filter(o => o.status === "pending" || o.status === "processing").length,
    cancelled: orders.filter(o => o.status === "cancelled").length,
  };

  // Loading Skeleton
  if (loading) {
    return (
      <div className="min-h-screen bg-[#F9F7F4]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="mb-10 rounded-[32px] bg-gradient-to-br from-[#2C1810] to-[#4A3021] p-8 animate-pulse">
            <div className="h-4 bg-white/20 rounded w-24 mb-4"></div>
            <div className="h-10 bg-white/20 rounded w-48 mb-3"></div>
            <div className="h-5 bg-white/20 rounded w-64"></div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="bg-white rounded-2xl p-5 animate-pulse">
                <div className="h-4 bg-[#E8DFD0] rounded w-20 mb-3"></div>
                <div className="h-8 bg-[#E8DFD0] rounded w-16"></div>
              </div>
            ))}
          </div>

          <div className="space-y-4">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="bg-white rounded-[28px] p-6 animate-pulse">
                <div className="flex justify-between mb-4">
                  <div className="h-6 bg-[#E8DFD0] rounded w-32"></div>
                  <div className="h-6 bg-[#E8DFD0] rounded w-24"></div>
                </div>
                <div className="h-4 bg-[#E8DFD0] rounded w-48"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Error
  if (error) {
    return (
      <div className="min-h-screen bg-[#F9F7F4] flex items-center justify-center px-4">
        <div className="text-center max-w-md">
          <div className="bg-red-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
            <XCircle className="w-10 h-10 text-red-500" />
          </div>
          <h3 className="text-xl font-serif text-[#2C1810] mb-2">Something went wrong</h3>
          <p className="text-[#8B7355] mb-6">{error}</p>
          <button
            onClick={fetchOrders}
            className="px-6 py-3 bg-[#2C1810] text-white rounded-xl inline-flex items-center gap-2 hover:bg-[#D4A853] transition-colors"
          >
            <RefreshCw className="w-4 h-4" /> Try Again
          </button>
        </div>
      </div>
    );
  }

  // Empty
  if (orders.length === 0) {
    return (
      <div className="min-h-screen bg-[#F9F7F4] flex items-center justify-center px-4">
        <div className="text-center max-w-md">
          <div className="bg-white w-32 h-32 rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm">
            <ShoppingBag className="w-16 h-16 text-[#D4A853]" />
          </div>
          <h2 className="text-3xl font-serif text-[#2C1810] mb-3">
            No Orders Yet
          </h2>
          <p className="text-[#8B7355] mb-8">
            Your order history will appear here once you make your first purchase
          </p>
          <Link
            to="/products"
            className="inline-flex items-center gap-2 px-8 py-4 bg-[#2C1810] text-white rounded-2xl hover:bg-[#D4A853] transition-all group"
          >
            Start Shopping 
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F9F7F4] pt-28">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        {/* Hero Section */}
        <div className="mb-10 rounded-[32px] bg-gradient-to-br from-[#2C1810] to-[#4A3021] p-6 md:p-8 text-white overflow-hidden relative group">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-[#D4A853]/10 rounded-full blur-2xl translate-y-1/2 -translate-x-1/2"></div>
          
          <div className="relative z-10">
            <div className="flex items-center gap-2 text-white/60 text-sm mb-3">
              <Package className="w-4 h-4" />
              <span>Account Overview</span>
            </div>
            <h1 className="font-serif text-3xl md:text-4xl mb-2 tracking-tight">
              My Orders
            </h1>
            <p className="text-white/70 text-sm md:text-base">
              Track and manage all your purchases in one place
            </p>
            <div className="mt-4 inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 text-sm">
              <TrendingUp className="w-4 h-4" />
              <span>{stats.total} Total Orders</span>
            </div>
          </div>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          <div className="bg-white rounded-2xl p-5 border border-[#E8DFD0] hover:shadow-md transition-all">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[#8B7355] text-sm">Total Orders</span>
              <ShoppingBag className="w-5 h-5 text-[#D4A853]" />
            </div>
            <p className="text-3xl font-bold text-[#2C1810]">{stats.total}</p>
          </div>
          
          <div className="bg-white rounded-2xl p-5 border border-[#E8DFD0] hover:shadow-md transition-all">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[#8B7355] text-sm">Completed</span>
              <CheckCircle className="w-5 h-5 text-green-600" />
            </div>
            <p className="text-3xl font-bold text-[#2C1810]">{stats.completed}</p>
          </div>
          
          <div className="bg-white rounded-2xl p-5 border border-[#E8DFD0] hover:shadow-md transition-all">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[#8B7355] text-sm">In Progress</span>
              <Clock className="w-5 h-5 text-amber-600" />
            </div>
            <p className="text-3xl font-bold text-[#2C1810]">{stats.pending}</p>
          </div>
          
          <div className="bg-white rounded-2xl p-5 border border-[#E8DFD0] hover:shadow-md transition-all">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[#8B7355] text-sm">Cancelled</span>
              <XCircle className="w-5 h-5 text-red-600" />
            </div>
            <p className="text-3xl font-bold text-[#2C1810]">{stats.cancelled}</p>
          </div>
        </div>

        {/* Orders List */}
        <div className="space-y-4">
          {orders.map((order) => (
            <OrderCard key={order.id} order={order} />
          ))}
        </div>
      </div>
    </div>
  );
}

//  إضافة نوع Order للدالة
function OrderCard({ order }: { order: Order }) {
  const status = STATUS_CONFIG[order.status] || STATUS_CONFIG.pending;
  const date = new Date(order.created_at).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
  
  const orderNumber = `#AK-${order.id.toString().padStart(6, "0")}`;
  
  // Timeline steps based on status
  const getTimelineSteps = () => {
    const steps = [
      { label: "Ordered", completed: true },
      { label: "Processing", completed: order.status !== "pending" },
      { label: "Shipped", completed: order.status === "shipped" || order.status === "delivered" || order.status === "completed" },
      { label: "Delivered", completed: order.status === "delivered" || order.status === "completed" },
    ];
    return steps;
  };

  return (
    <Link
      to={`/orders/${order.id}`}
      className="group block bg-white rounded-[28px] overflow-hidden border border-[#ECE4D8] hover:border-[#D4A853]/30 hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5"
    >
      {/* Header */}
      <div className="p-5 md:p-6 border-b border-[#E8DFD0] bg-gradient-to-r from-white to-[#F9F7F4]">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 md:w-14 md:h-14 rounded-2xl bg-[#F5F0E8] flex items-center justify-center flex-shrink-0">
              <Package className="w-6 h-6 text-[#D4A853]" />
            </div>
            
            <div>
              <p className="font-semibold text-[#2C1810] text-lg md:text-xl tracking-tight">
                {orderNumber}
              </p>
              <div className="flex items-center gap-3 mt-1 flex-wrap">
                <p className="text-xs text-[#8B7355] flex items-center gap-1">
                  <Calendar className="w-3 h-3" /> {date}
                </p>
              </div>
            </div>
          </div>
          
          <div className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold ${status.bgColor} ${status.color} border ${status.borderColor}`}>
            {status.icon}
            {status.label}
          </div>
        </div>
      </div>

      {/* Timeline */}
      {order.status !== "cancelled" && (
        <div className="px-5 md:px-6 pt-4 pb-3 border-b border-[#E8DFD0] bg-white">
          <div className="flex items-center justify-between">
            {getTimelineSteps().map((step, idx) => (
              <div key={idx} className="flex-1 relative">
                <div className="flex flex-col items-center">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${
                    step.completed 
                      ? "bg-green-500 text-white" 
                      : "bg-[#E8DFD0] text-[#8B7355]"
                  }`}>
                    {step.completed ? (
                      <CheckCircle className="w-5 h-5" />
                    ) : (
                      <Circle className="w-5 h-5" />
                    )}
                  </div>
                  <p className={`text-xs mt-2 font-medium ${
                    step.completed ? "text-[#2C1810]" : "text-[#8B7355]"
                  }`}>
                    {step.label}
                  </p>
                </div>
                {idx < 3 && (
                  <div className={`absolute top-4 left-1/2 w-full h-0.5 -translate-y-1/2 ${
                    step.completed && getTimelineSteps()[idx + 1]?.completed
                      ? "bg-green-500"
                      : "bg-[#E8DFD0]"
                  }`} />
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Footer */}
      <div className="p-5 md:p-6 bg-white flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-4 text-sm">
          <div className="flex items-center gap-2 text-[#8B7355]">
            <CreditCard className="w-4 h-4" />
            <span>{order.payment_method?.toUpperCase() || "N/A"}</span>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="text-right">
            <p className="text-xs text-[#8B7355]">Total Amount</p>
            <p className="text-2xl font-bold text-[#2C1810] tracking-tight">
              ${order.total_amount?.toFixed(2) || "0.00"}
            </p>
          </div>
          <ChevronRight className="w-5 h-5 text-[#8B7355] transition-transform group-hover:translate-x-1 group-hover:text-[#D4A853]" />
        </div>
      </div>
    </Link>
  );
}