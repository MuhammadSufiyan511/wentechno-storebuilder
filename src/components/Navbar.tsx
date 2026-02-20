import { useState } from 'react';
import { Search, ShoppingBag, Heart, User, Menu, X, ChevronDown } from 'lucide-react';

interface NavbarProps {
  cartCount: number;
  onCartClick: () => void;
  onNavigate: (page: 'home' | 'shop') => void;
  currentPage: string;
}

export function Navbar({ cartCount, onCartClick, onNavigate, currentPage }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);

  return (
    <>
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-primary-700 via-primary-600 to-purple-600 text-white text-center py-2 px-4 text-sm font-medium">
        <span className="animate-shimmer inline-block">✨ Free shipping on orders over $99 — Use code <span className="font-bold">LUXE2024</span> for 15% off</span>
      </div>

      {/* Main Navbar */}
      <nav className="sticky top-0 z-50 glass border-b border-white/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-18">
            {/* Logo */}
            <div className="flex items-center gap-8">
              <button onClick={() => onNavigate('home')} className="flex items-center gap-2 group">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-600 to-purple-600 flex items-center justify-center shadow-lg shadow-primary-200 group-hover:shadow-primary-300 transition-shadow">
                  <span className="text-white font-bold text-lg">L</span>
                </div>
                <span className="text-2xl font-bold tracking-tight text-slate-900">LUXE</span>
              </button>

              {/* Desktop Nav Links */}
              <div className="hidden lg:flex items-center gap-1">
                {['Home', 'Shop', 'Collections', 'Deals'].map((item) => (
                  <button
                    key={item}
                    onClick={() => onNavigate(item.toLowerCase() === 'home' ? 'home' : 'shop')}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 flex items-center gap-1 ${
                      (item.toLowerCase() === currentPage)
                        ? 'text-primary-700 bg-primary-50'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                    }`}
                  >
                    {item}
                    {(item === 'Collections' || item === 'Shop') && <ChevronDown className="w-3.5 h-3.5" />}
                  </button>
                ))}
              </div>
            </div>

            {/* Search Bar */}
            <div className={`hidden md:flex items-center flex-1 max-w-md mx-8 transition-all duration-300 ${searchFocused ? 'max-w-lg' : ''}`}>
              <div className={`relative w-full transition-all duration-300 ${searchFocused ? 'scale-105' : ''}`}>
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search products, brands, categories..."
                  onFocus={() => setSearchFocused(true)}
                  onBlur={() => setSearchFocused(false)}
                  className={`w-full pl-11 pr-4 py-2.5 rounded-xl border-2 bg-slate-50/80 text-sm placeholder-slate-400 transition-all duration-300 outline-none ${
                    searchFocused
                      ? 'border-primary-400 bg-white shadow-lg shadow-primary-100 ring-4 ring-primary-50'
                      : 'border-slate-200 hover:border-slate-300'
                  }`}
                />
              </div>
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-1">
              <button className="hidden sm:flex p-2.5 rounded-xl text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-all duration-200">
                <Heart className="w-5 h-5" />
              </button>
              <button className="hidden sm:flex p-2.5 rounded-xl text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-all duration-200">
                <User className="w-5 h-5" />
              </button>
              <button
                onClick={onCartClick}
                className="relative p-2.5 rounded-xl text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-all duration-200"
              >
                <ShoppingBag className="w-5 h-5" />
                {cartCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-5 h-5 bg-gradient-to-r from-primary-600 to-purple-600 text-white text-xs font-bold rounded-full flex items-center justify-center shadow-lg animate-fade-in">
                    {cartCount}
                  </span>
                )}
              </button>
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="lg:hidden p-2.5 rounded-xl text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-all"
              >
                {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-slate-100 animate-fade-in">
            <div className="px-4 py-4 space-y-1">
              <div className="mb-3 md:hidden">
                <div className="relative">
                  <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Search products..."
                    className="w-full pl-11 pr-4 py-2.5 rounded-xl border-2 border-slate-200 bg-slate-50/80 text-sm placeholder-slate-400 outline-none focus:border-primary-400 focus:bg-white"
                  />
                </div>
              </div>
              {['Home', 'Shop', 'Collections', 'Deals'].map((item) => (
                <button
                  key={item}
                  onClick={() => { onNavigate(item.toLowerCase() === 'home' ? 'home' : 'shop'); setMobileOpen(false); }}
                  className="w-full text-left px-4 py-3 rounded-xl text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition-all"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>
    </>
  );
}
