
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useProtectedRoute } from '../hooks/useProtectedRoute';
import {
  User,
  Mail,
  Phone,
  Building2,
  MapPin,
  Briefcase,
  Package,
  Heart,
  LogOut,
  ChevronRight,
  Shield,
  Edit2,
  Calendar,
  Award,
  Clock,
  CheckCircle,
  ShoppingBag,
} from 'lucide-react';

export default function Profile() {
  useProtectedRoute('/login');
  const { user, logout } = useAuth();
  const [isEditing, setIsEditing] = useState(false);

  if (!user) return null;

  const isCompany = user.role === 'company';
  const fullName = `${user.first_name} ${user.last_name}`.trim();
  const memberSince = new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

  // Mock stats - replace with real data from API
  const stats = {
    orders: 12,
    completed: 10,
    wishlist: 5,
    spent: 1249.99,
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F9F7F4] to-[#F5F0E8] pt-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="font-serif text-3xl md:text-4xl text-[#2C1810] mb-2">
            My Account
          </h1>
          <p className="text-[#8B7355]">
            Manage your profile, track orders and view your activity
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Sidebar - Profile Card */}
          <div className="lg:col-span-1">
            {/* Profile Card */}
            <div className="bg-white rounded-2xl border border-[#E8DFD0] overflow-hidden shadow-sm hover:shadow-md transition-shadow">
              {/* Cover Image */}
              <div className="h-24 bg-gradient-to-r from-[#2C1810] to-[#4A3021]"></div>
              
              {/* Avatar */}
              <div className="px-6 pb-6">
                <div className="relative -mt-12 mb-4">
                  <div className="w-24 h-24 bg-white rounded-full p-1 shadow-lg mx-auto">
                    <div className="w-full h-full bg-gradient-to-br from-[#D4A853] to-[#B8913A] rounded-full flex items-center justify-center">
                      <User className="w-10 h-10 text-white" />
                    </div>
                  </div>
                  <button 
                    onClick={() => setIsEditing(true)}
                    className="absolute bottom-0 right-1/3 translate-x-1/2 p-1.5 bg-white rounded-full shadow-md hover:bg-[#F5F0E8] transition-colors"
                  >
                    <Edit2 className="w-3 h-3 text-[#8B7355]" />
                  </button>
                </div>

                <div className="text-center">
                  <h2 className="font-serif text-xl text-[#2C1810] mb-1">
                    {fullName}
                  </h2>
                  <div className="flex items-center justify-center gap-2 mb-3">
                    <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium ${
                      isCompany
                        ? 'bg-purple-100 text-purple-700'
                        : 'bg-[#D4A853]/10 text-[#D4A853]'
                    }`}>
                      <Shield className="w-3 h-3" />
                      {isCompany ? 'Company Account' : 'Customer'}
                    </span>
                  </div>
                  
                  <div className="flex items-center justify-center gap-1 text-xs text-[#8B7355] mb-6">
                    <Calendar className="w-3 h-3" />
                    <span>Member since {memberSince}</span>
                  </div>

                  <button
                    onClick={logout}
                    className="w-full flex items-center justify-center gap-2 px-4 py-2.5 border border-red-200 text-red-600 rounded-xl hover:bg-red-50 transition-all text-sm font-medium"
                  >
                    <LogOut className="w-4 h-4" /> Sign Out
                  </button>
                </div>
              </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-2 gap-3 mt-4">
              <div className="bg-white rounded-xl border border-[#E8DFD0] p-3 text-center">
                <Package className="w-5 h-5 text-[#D4A853] mx-auto mb-1" />
                <p className="text-xl font-bold text-[#2C1810]">{stats.orders}</p>
                <p className="text-xs text-[#8B7355]">Total Orders</p>
              </div>
              <div className="bg-white rounded-xl border border-[#E8DFD0] p-3 text-center">
                <CheckCircle className="w-5 h-5 text-green-600 mx-auto mb-1" />
                <p className="text-xl font-bold text-[#2C1810]">{stats.completed}</p>
                <p className="text-xs text-[#8B7355]">Completed</p>
              </div>
              <div className="bg-white rounded-xl border border-[#E8DFD0] p-3 text-center">
                <Heart className="w-5 h-5 text-rose-500 mx-auto mb-1" />
                <p className="text-xl font-bold text-[#2C1810]">{stats.wishlist}</p>
                <p className="text-xs text-[#8B7355]">Wishlist</p>
              </div>
              <div className="bg-white rounded-xl border border-[#E8DFD0] p-3 text-center">
                <ShoppingBag className="w-5 h-5 text-amber-600 mx-auto mb-1" />
                <p className="text-xl font-bold text-[#2C1810]">${stats.spent}</p>
                <p className="text-xs text-[#8B7355]">Total Spent</p>
              </div>
            </div>

            {/* Quick Links */}
            <div className="mt-4 bg-white rounded-2xl border border-[#E8DFD0] overflow-hidden">
              <Link
                to="/orders"
                className="flex items-center justify-between p-4 hover:bg-[#F5F0E8] transition-colors group"
              >
                <div className="flex items-center gap-3">
                  <Package className="w-5 h-5 text-[#D4A853]" />
                  <span className="text-[#2C1810] font-medium">My Orders</span>
                </div>
                <ChevronRight className="w-4 h-4 text-[#8B7355] group-hover:translate-x-1 transition-transform" />
              </Link>
              <div className="h-px bg-[#E8DFD0] mx-4" />
              <Link
                to="/wishlist"
                className="flex items-center justify-between p-4 hover:bg-[#F5F0E8] transition-colors group"
              >
                <div className="flex items-center gap-3">
                  <Heart className="w-5 h-5 text-rose-500" />
                  <span className="text-[#2C1810] font-medium">Wishlist</span>
                </div>
                <ChevronRight className="w-4 h-4 text-[#8B7355] group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>

          {/* Main Content - Account Details */}
          <div className="lg:col-span-2 space-y-6">
            {/* Account Details */}
            <div className="bg-white rounded-2xl border border-[#E8DFD0] overflow-hidden">
              <div className="p-6 border-b border-[#E8DFD0]">
                <h3 className="font-serif text-lg text-[#2C1810] flex items-center gap-2">
                  <Shield className="w-5 h-5 text-[#D4A853]" /> Account Information
                </h3>
              </div>
              
              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* First Name */}
                  <div className="p-4 bg-[#F9F7F4] rounded-xl border border-[#E8DFD0]/50 hover:border-[#D4A853]/30 transition-colors">
                    <div className="flex items-center gap-2 text-[#8B7355] text-sm mb-1">
                      <User className="w-4 h-4" /> First Name
                    </div>
                    <p className="text-[#2C1810] font-medium">{user.first_name}</p>
                  </div>
                  
                  {/* Last Name */}
                  <div className="p-4 bg-[#F9F7F4] rounded-xl border border-[#E8DFD0]/50 hover:border-[#D4A853]/30 transition-colors">
                    <div className="flex items-center gap-2 text-[#8B7355] text-sm mb-1">
                      <User className="w-4 h-4" /> Last Name
                    </div>
                    <p className="text-[#2C1810] font-medium">{user.last_name}</p>
                  </div>
                  
                  {/* Email */}
                  <div className="p-4 bg-[#F9F7F4] rounded-xl border border-[#E8DFD0]/50 hover:border-[#D4A853]/30 transition-colors">
                    <div className="flex items-center gap-2 text-[#8B7355] text-sm mb-1">
                      <Mail className="w-4 h-4" /> Email Address
                    </div>
                    <p className="text-[#2C1810] font-medium">{user.email}</p>
                  </div>
                  
                  {/* Role */}
                  <div className="p-4 bg-[#F9F7F4] rounded-xl border border-[#E8DFD0]/50 hover:border-[#D4A853]/30 transition-colors">
                    <div className="flex items-center gap-2 text-[#8B7355] text-sm mb-1">
                      <Award className="w-4 h-4" /> Account Type
                    </div>
                    <p className="text-[#2C1810] font-medium capitalize">{user.role}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Information */}
            <div className="bg-white rounded-2xl border border-[#E8DFD0] overflow-hidden">
              <div className="p-6 border-b border-[#E8DFD0]">
                <h3 className="font-serif text-lg text-[#2C1810] flex items-center gap-2">
                  <Phone className="w-5 h-5 text-[#D4A853]" /> Contact Information
                </h3>
              </div>
              
              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Phone */}
                  <div className="p-4 bg-[#F9F7F4] rounded-xl border border-[#E8DFD0]/50">
                    <div className="flex items-center gap-2 text-[#8B7355] text-sm mb-1">
                      <Phone className="w-4 h-4" /> Phone Number
                    </div>
                    <p className="text-[#2C1810] font-medium">
                      <span className="text-[#8B7355] text-sm">Not provided</span>
                    </p>
                    <button className="mt-2 text-xs text-[#D4A853] hover:text-[#2C1810] transition-colors">
                      + Add Phone Number
                    </button>
                  </div>
                  
                  {/* Address */}
                  <div className="p-4 bg-[#F9F7F4] rounded-xl border border-[#E8DFD0]/50">
                    <div className="flex items-center gap-2 text-[#8B7355] text-sm mb-1">
                      <MapPin className="w-4 h-4" /> Default Address
                    </div>
                    <p className="text-[#2C1810] font-medium">
                      <span className="text-[#8B7355] text-sm">No address saved</span>
                    </p>
                    <button className="mt-2 text-xs text-[#D4A853] hover:text-[#2C1810] transition-colors">
                      + Add Address
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Company Information (only for company role) */}
            {isCompany && (
              <div className="bg-white rounded-2xl border border-[#E8DFD0] overflow-hidden">
                <div className="p-6 border-b border-[#E8DFD0]">
                  <h3 className="font-serif text-lg text-[#2C1810] flex items-center gap-2">
                    <Briefcase className="w-5 h-5 text-[#D4A853]" /> Company Information
                  </h3>
                </div>
                
                <div className="p-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Business Name */}
                    <div className="p-4 bg-[#F9F7F4] rounded-xl border border-[#E8DFD0]/50">
                      <div className="flex items-center gap-2 text-[#8B7355] text-sm mb-1">
                        <Building2 className="w-4 h-4" /> Business Name
                      </div>
                      <p className="text-[#2C1810] font-medium">
                        <span className="text-[#8B7355] text-sm">Not provided</span>
                      </p>
                      <button className="mt-2 text-xs text-[#D4A853] hover:text-[#2C1810] transition-colors">
                        + Add Business Info
                      </button>
                    </div>
                    
                    {/* Tax ID */}
                    <div className="p-4 bg-[#F9F7F4] rounded-xl border border-[#E8DFD0]/50">
                      <div className="flex items-center gap-2 text-[#8B7355] text-sm mb-1">
                        <Briefcase className="w-4 h-4" /> Tax ID / VAT Number
                      </div>
                      <p className="text-[#2C1810] font-medium">
                        <span className="text-[#8B7355] text-sm">Not provided</span>
                      </p>
                    </div>
                    
                    {/* Business Address */}
                    <div className="p-4 bg-[#F9F7F4] rounded-xl border border-[#E8DFD0]/50 md:col-span-2">
                      <div className="flex items-center gap-2 text-[#8B7355] text-sm mb-1">
                        <MapPin className="w-4 h-4" /> Business Address
                      </div>
                      <p className="text-[#2C1810] font-medium">
                        <span className="text-[#8B7355] text-sm">No business address saved</span>
                      </p>
                      <button className="mt-2 text-xs text-[#D4A853] hover:text-[#2C1810] transition-colors">
                        + Add Business Address
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Recent Activity */}
            <div className="bg-white rounded-2xl border border-[#E8DFD0] overflow-hidden">
              <div className="p-6 border-b border-[#E8DFD0]">
                <h3 className="font-serif text-lg text-[#2C1810] flex items-center gap-2">
                  <Clock className="w-5 h-5 text-[#D4A853]" /> Recent Activity
                </h3>
              </div>
              
              <div className="p-6">
                <div className="space-y-3">
                  {[1, 2, 3].map((_, i) => (
                    <div key={i} className="flex items-center justify-between p-3 bg-[#F9F7F4] rounded-xl">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-[#D4A853]/10 rounded-full flex items-center justify-center">
                          <Package className="w-5 h-5 text-[#D4A853]" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-[#2C1810]">Order #AK-00{i+1}234</p>
                          <p className="text-xs text-[#8B7355]">Completed • 2 days ago</p>
                        </div>
                      </div>
                      <Link 
                        to={`/orders/${i+1}`}
                        className="text-xs text-[#D4A853] hover:text-[#2C1810] transition-colors"
                      >
                        View Details
                      </Link>
                    </div>
                  ))}
                </div>
                
                <Link 
                  to="/orders"
                  className="mt-4 text-center block text-sm text-[#D4A853] hover:text-[#2C1810] transition-colors"
                >
                  View All Orders →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}