import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { useProtectedRoute } from "../hooks/useProtectedRoute";
import { orderApi } from "../api/orders";
import {
  Loader2,
  RefreshCw,
  XCircle,
  Clock,
  Package,
  Truck,
  Home,
  CreditCard,
  Calendar,
  ChevronRight
} from "lucide-react";

const getStatusConfig = (status: string) => {
  switch (status) {
    case 'pending':
      return { label: 'Pending', color: 'text-amber-700', bgColor: 'bg-amber-50', borderColor: 'border-amber-200', icon: <Clock className="w-4 h-4" /> };
    case 'processing':
      return { label: 'Processing', color: 'text-blue-700', bgColor: 'bg-blue-50', borderColor: 'border-blue-200', icon: <Package className="w-4 h-4" /> };
    case 'shipped':
      return { label: 'Shipped', color: 'text-purple-700', bgColor: 'bg-purple-50', borderColor: 'border-purple-200', icon: <Truck className="w-4 h-4" /> };
    case 'delivered':
      return { label: 'Delivered', color: 'text-green-700', bgColor: 'bg-green-50', borderColor: 'border-green-200', icon: <Home className="w-4 h-4" /> };
    case 'cancelled':
      return { label: 'Cancelled', color: 'text-red-700', bgColor: 'bg-red-50', borderColor: 'border-red-200', icon: <XCircle className="w-4 h-4" /> };
    default:
      return { label: status, color: 'text-gray-700', bgColor: 'bg-gray-50', borderColor: 'border-gray-200', icon: <Package className="w-4 h-4" /> };
  }
};

export default function OrderDetail() {
  useProtectedRoute("/login");
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [order, setOrder] = useState<any>(null);
  const [items, setItems] = useState<any[]>([]);
  const [summary, setSummary] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchOrder = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await orderApi.getOrderById(Number(id));
      console.log("API Response:", response); // تأكد من شكل البيانات
      
      if (response.success) {
        setOrder(response.data.order);
        setItems(response.data.items || []);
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

  const formatDate = (dateString: string) => {
    if (!dateString) return "";
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const orderNumber = order ? `#AK-${order.id?.toString().padStart(6, "0") || order.id}` : "";
  const statusConfig = order ? getStatusConfig(order.status) : null;

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F9F7F4] flex items-center justify-center">
        <Loader2 className="w-10 h-10 text-[#D4A853] animate-spin" />
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className="min-h-screen bg-[#F9F7F4] flex items-center justify-center px-4">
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
    <div className="min-h-screen bg-[#F9F7F4] pt-28">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-[#8B7355] mb-6">
          <Link to="/" className="hover:text-[#D4A853] transition-colors">Home</Link>
          <ChevronRight className="w-3 h-3" />
          <Link to="/orders" className="hover:text-[#D4A853] transition-colors">Orders</Link>
          <ChevronRight className="w-3 h-3" />
          <span className="text-[#2C1810] font-medium">{orderNumber}</span>
        </div>

 

        {/* Hero Header */}
        <div className="bg-white rounded-[28px] border border-[#E8DFD0] p-6 md:p-8 mb-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <p className="text-sm uppercase tracking-wider text-[#D4A853] font-medium">Order Details</p>
              <h1 className="font-serif text-3xl md:text-4xl text-[#2C1810] mt-2">{orderNumber}</h1>
              <div className="flex items-center gap-3 mt-2 text-sm text-[#8B7355]">
                <Calendar className="w-4 h-4" />
                <span>{formatDate(order.created_at)}</span>
              </div>
            </div>
            
            {statusConfig && (
              <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold ${statusConfig.bgColor} ${statusConfig.color} border ${statusConfig.borderColor}`}>
                {statusConfig.icon}
                {statusConfig.label}
              </div>
            )}
          </div>
        </div>

        {/* Items Section */}
        <div className="bg-white rounded-[28px] border border-[#E8DFD0] p-6 md:p-8 mb-6">
          <h2 className="font-serif text-xl text-[#2C1810] mb-6 flex items-center gap-2">
            <Package className="w-5 h-5 text-[#D4A853]" />
            Order Items ({items.length})
          </h2>
          
          <div className="space-y-4">
            {items.map((item, index) => (
              <div key={item.id || index} className="flex gap-4 py-4 border-b border-[#E8DFD0] last:border-0">
                <div className="w-16 h-16 rounded-xl bg-[#F5F0E8] flex items-center justify-center flex-shrink-0">
                  {item.product_image ? (
                    <img src={item.product_image} alt={item.product_name} className="w-full h-full object-cover rounded-xl" />
                  ) : (
                    <Package className="w-6 h-6 text-[#D4A853]" />
                  )}
                </div>
                
                <div className="flex-1">
                  <Link to={`/products/${item.product_id}`} className="font-medium text-[#2C1810] hover:text-[#D4A853] transition-colors">
                    {item.product_name}
                  </Link>
                  <p className="text-sm text-[#8B7355] mt-1">{item.variant_details || "Standard"}</p>
                  <div className="flex items-center gap-4 mt-2 text-sm">
                    <span className="text-[#8B7355]">Qty: {item.quantity}</span>
                    <span className="text-[#D4A853]">×</span>
                    <span className="text-[#2C1810]">${(item.unit_price || item.price || 0).toFixed(2)}</span>
                  </div>
                </div>
                
                <div className="text-right">
                  <p className="font-bold text-[#2C1810]">${(item.total || item.subtotal || 0).toFixed(2)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Summary */}
        <div className="bg-white rounded-[28px] border border-[#E8DFD0] p-6 md:p-8">
          <h2 className="font-serif text-xl text-[#2C1810] mb-6 flex items-center gap-2">
            <CreditCard className="w-5 h-5 text-[#D4A853]" />
            Order Summary
          </h2>
          
          <div className="space-y-3">
            <div className="flex justify-between py-2">
              <span className="text-[#8B7355]">Items</span>
              <span className="text-[#2C1810]">{summary?.items_count || items.length}</span>
            </div>
            <div className="flex justify-between py-2">
              <span className="text-[#8B7355]">Payment Method</span>
              <span className="text-[#2C1810] uppercase">{order.payment_method || "N/A"}</span>
            </div>
            <div className="flex justify-between py-2">
              <span className="text-[#8B7355]">Order Status</span>
              <span className={`capitalize font-medium ${statusConfig?.color}`}>{order.status || "N/A"}</span>
            </div>
            <div className="h-px bg-[#E8DFD0] my-2" />
            <div className="flex justify-between py-2 text-lg font-bold">
              <span className="text-[#2C1810]">Total Amount</span>
              <span className="text-[#2C1810]">${(summary?.total_amount || order.total_amount || 0).toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}