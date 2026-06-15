// ============================================
// Navbar — Global navigation with auth & cart integration
// Shows: Logo, nav links, cart badge, user menu (when logged in)
// Adapts: Transparent on hero, glassmorphic on scroll
// ============================================

import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
// import { useCart } from '../context/CartContext';
import {
  ShoppingBag,
  User,
  Menu,
  X,
  LogOut,
  Package,
  Heart,
  ChevronDown,
} from 'lucide-react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const { isAuthenticated, user, logout } = useAuth();
  // const { itemCount } = useCart();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false);
    setUserMenuOpen(false);
  }, [location.pathname]);

  // Desktop navigation links only (no mobile-only categories)
  const desktopNavLinks = [
    { to: '/', label: 'Home' },
    { to: '/products', label: 'Collection' },
  ];

  // Mobile navigation links (simplified, no category filters)
  const mobileNavLinks = [
    { to: '/', label: 'Home' },
    { to: '/products', label: 'Collection' },
  ];

  const isHome = location.pathname === '/';

  // Get user display name
  const userDisplayName = user?.first_name
    ? `${user.first_name} ${user.last_name || ''}`.trim()
    : user?.first_name || user?.email || 'Account';

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled || !isHome
          ? 'bg-white/80 backdrop-blur-xl shadow-sm border-b border-[#E8DFD0]/50'
          : 'bg-transparent'
        }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className={`w-8 h-8 md:w-10 md:h-10 rounded-full overflow-hidden transition-all ${scrolled || !isHome ? 'shadow-md' : ''
              }`}>
              <img
                src="/images/logo.png"
                alt="Al-Kotni"
                className="w-full h-full object-cover"
              />
            </div>
            <h1 className={`font-serif text-2xl md:text-3xl tracking-wide transition-colors ${scrolled || !isHome ? 'text-[#2C1810]' : 'text-[#2C1810]'
              }`}>
              Al-<span className="text-[#D4A853]">Kotni</span>
            </h1>
          </Link>

          {/* Desktop Navigation - Only Home & Collection */}
          <div className="hidden md:flex items-center gap-8">
            {desktopNavLinks.map((link) => (
              <Link
                key={link.to + link.label}
                to={link.to}
                className={`text-sm font-medium transition-colors hover:text-[#D4A853] ${location.pathname === link.to ? 'text-[#D4A853]' : 'text-[#8B7355]'
                  }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-3">
            {/* Cart */}
            <Link
              to="/cart"
              className={`relative p-2 rounded-xl transition-all hover:bg-[#F5F0E8] ${scrolled || !isHome ? 'text-[#2C1810]' : 'text-[#2C1810]'
                }`}
            >
              <ShoppingBag className="w-5 h-5" />
              {/* {itemCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-[#D4A853] text-white text-xs font-bold rounded-full flex items-center justify-center">
                  {itemCount > 9 ? '9+' : itemCount}
                </span>
              )} */}
            </Link>

            {/* Auth */}
            {isAuthenticated ? (
              <div className="relative">
                <button
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                  className={`flex items-center gap-2 p-2 rounded-xl transition-all hover:bg-[#F5F0E8] ${scrolled || !isHome ? 'text-[#2C1810]' : 'text-[#2C1810]'
                    }`}
                >
                  <div className="w-8 h-8 bg-[#D4A853]/10 rounded-full flex items-center justify-center">
                    <User className="w-4 h-4 text-[#D4A853]" />
                  </div>
                  <span className="hidden sm:block text-sm font-medium text-[#2C1810]">
                    {userDisplayName.length > 15 ? userDisplayName.substring(0, 15) + '...' : userDisplayName}
                  </span>
                  <ChevronDown className={`w-3 h-3 transition-transform ${userMenuOpen ? 'rotate-180' : ''}`} />
                </button>

                {/* Dropdown */}
                {userMenuOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-xl border border-[#E8DFD0] overflow-hidden z-50">
                    <Link
                      to="/profile"
                      className="flex items-center gap-3 px-4 py-3 hover:bg-[#F5F0E8] transition-colors text-[#2C1810]"
                      onClick={() => setUserMenuOpen(false)}
                    >
                      <User className="w-4 h-4 text-[#8B7355]" /> My Profile
                    </Link>
                    <Link
                      to="/orders"
                      className="flex items-center gap-3 px-4 py-3 hover:bg-[#F5F0E8] transition-colors text-[#2C1810]"
                      onClick={() => setUserMenuOpen(false)}
                    >
                      <Package className="w-4 h-4 text-[#8B7355]" /> My Orders
                    </Link>
                    <Link
                      to="/wishlist"
                      className="flex items-center gap-3 px-4 py-3 hover:bg-[#F5F0E8] transition-colors text-[#2C1810]"
                      onClick={() => setUserMenuOpen(false)}
                    >
                      <Heart className="w-4 h-4 text-[#8B7355]" /> Wishlist
                    </Link>
                    <div className="h-px bg-[#E8DFD0]" />
                    <button
                      onClick={() => { logout(); setUserMenuOpen(false); }}
                      className="w-full flex items-center gap-3 px-4 py-3 hover:bg-red-50 text-red-600 transition-colors text-left"
                    >
                      <LogOut className="w-4 h-4" /> Sign Out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="hidden sm:flex items-center gap-2">
                <Link
                  to="/login"
                  className={`px-4 py-2 text-sm font-medium rounded-xl transition-all ${scrolled || !isHome
                      ? 'text-[#2C1810] hover:bg-[#F5F0E8]'
                      : 'text-[#2C1810] hover:bg-white/20'
                    }`}
                >
                  Sign In
                </Link>
                <Link
                  to="/register"
                  className="px-4 py-2 text-sm font-medium bg-[#2C1810] text-white rounded-xl hover:bg-[#3D2418] transition-all"
                >
                  Join
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}