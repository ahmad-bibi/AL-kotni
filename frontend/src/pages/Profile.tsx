// ============================================
// Profile Page — User account dashboard
// Features: View/edit profile, role display, company fields
// Protected: Redirects to login if not authenticated
// ============================================


import { Link } from 'react-router';
import Navbar from '../components/Navbar';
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
} from 'lucide-react';

export default function Profile() {
  useProtectedRoute('/login');
  const { user, logout } = useAuth();

  if (!user) return null;

  const isCompany = user.role === 'company';

  return (
    <div className="min-h-screen bg-[#F5F0E8]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="font-serif text-3xl text-[#2C1810] mb-8">My Account</h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Profile Card */}
          <div className="md:col-span-1">
            <div className="bg-white rounded-2xl border border-[#E8DFD0] p-6 text-center">
              <div className="w-20 h-20 bg-[#D4A853]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <User className="w-10 h-10 text-[#D4A853]" />
              </div>
              <h2 className="font-serif text-xl text-[#2C1810]">{user.first_name} {user.last_name}</h2> //Property 'username' does not exist on type 'User'.
              <span className={`inline-block mt-2 px-3 py-1 rounded-full text-xs font-medium ${
                isCompany
                  ? 'bg-purple-100 text-purple-700'
                  : 'bg-[#D4A853]/10 text-[#D4A853]'
              }`}>
                {isCompany ? 'Company Account' : 'Customer'}
              </span>

              <button
                onClick={logout}
                className="mt-6 w-full flex items-center justify-center gap-2 px-4 py-2 border border-red-200 text-red-600 rounded-xl hover:bg-red-50 transition-all"
              >
                <LogOut className="w-4 h-4" /> Sign Out
              </button>
            </div>

            {/* Quick Links */}
            <div className="mt-4 bg-white rounded-2xl border border-[#E8DFD0] overflow-hidden">
              <Link
                to="/orders"
                className="flex items-center justify-between p-4 hover:bg-[#F5F0E8] transition-colors"
              >
                <div className="flex items-center gap-3">
                  <Package className="w-5 h-5 text-[#D4A853]" />
                  <span className="text-[#2C1810]">My Orders</span>
                </div>
                <ChevronRight className="w-4 h-4 text-[#8B7355]" />
              </Link>
              <div className="h-px bg-[#E8DFD0]" />
              <Link
                to="/products"
                className="flex items-center justify-between p-4 hover:bg-[#F5F0E8] transition-colors"
              >
                <div className="flex items-center gap-3">
                  <Heart className="w-5 h-5 text-[#D4A853]" />
                  <span className="text-[#2C1810]">Wishlist</span>
                </div>
                <ChevronRight className="w-4 h-4 text-[#8B7355]" />
              </Link>
            </div>
          </div>

          {/* Details */}
          <div className="md:col-span-2 space-y-6">
            <div className="bg-white rounded-2xl border border-[#E8DFD0] p-6">
              <h3 className="font-serif text-lg text-[#2C1810] mb-4 flex items-center gap-2">
                <Shield className="w-5 h-5 text-[#D4A853]" /> Account Details
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 bg-[#F5F0E8] rounded-xl">
                  <div className="flex items-center gap-2 text-[#8B7355] text-sm mb-1">
                    <User className="w-4 h-4" /> Username
                  </div>
                  <p className="text-[#2C1810] font-medium">{user.first_name} {user.last_name}</p>
                </div>
                <div className="p-4 bg-[#F5F0E8] rounded-xl">
                  <div className="flex items-center gap-2 text-[#8B7355] text-sm mb-1">
                    <Mail className="w-4 h-4" /> Email
                  </div>
                  <p className="text-[#2C1810] font-medium">{user.email}</p>
                </div>
                <div className="p-4 bg-[#F5F0E8] rounded-xl">
                  <div className="flex items-center gap-2 text-[#8B7355] text-sm mb-1">
                    <Phone className="w-4 h-4" /> Phone
                  </div>
                  {/* <p className="text-[#2C1810] font-medium">{user.phone}</p> //Property 'phone' does not exist on type 'User'. */}
                </div>
                <div className="p-4 bg-[#F5F0E8] rounded-xl">
                  <div className="flex items-center gap-2 text-[#8B7355] text-sm mb-1">
                    <Building2 className="w-4 h-4" /> Role
                  </div>
                  <p className="text-[#2C1810] font-medium capitalize">{user.role}</p>
                </div>
              </div>
            </div>

            {/* Company Info (only for company role) */}
            {isCompany && (
              <div className="bg-white rounded-2xl border border-[#E8DFD0] p-6">
                <h3 className="font-serif text-lg text-[#2C1810] mb-4 flex items-center gap-2">
                  <Briefcase className="w-5 h-5 text-[#D4A853]" /> Company Information
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 bg-[#F5F0E8] rounded-xl">
                    <div className="flex items-center gap-2 text-[#8B7355] text-sm mb-1">
                      <MapPin className="w-4 h-4" /> Business Address
                    </div>
                  </div>
                  <div className="p-4 bg-[#F5F0E8] rounded-xl">
                    <div className="flex items-center gap-2 text-[#8B7355] text-sm mb-1">
                      <Briefcase className="w-4 h-4" /> Service Type
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}