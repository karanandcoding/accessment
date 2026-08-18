import React, { useState } from 'react';
import { ShoppingBag, Menu, X, ArrowRight, MapPin } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const { totalCount, setIsCartDrawerOpen, isAnimatingCart } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-xl bg-[#08090d]/80 border-b border-white/[0.08] transition-all duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-18">
          
          {/* Brand Logo & Wordmark */}
          <div className="flex items-center gap-3">
            <a 
              href="#" 
              className="flex items-center gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 rounded-lg p-1"
            >
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center shadow-glow-sm shadow-emerald-500/20 group-hover:scale-105 transition-transform duration-200">
                <svg className="w-5 h-5 text-zinc-950" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2L3 9V20C3 20.5523 3.44772 21 4 21H9V14H15V21H20C20.5523 21 21 20.5523 21 20V9L12 2Z" />
                </svg>
              </div>
              <div className="flex flex-col">
                <span className="font-extrabold text-lg tracking-tight text-white flex items-center gap-1.5 font-sans">
                  QuickPick
                  <span className="text-[10px] uppercase font-bold tracking-widest px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    Local
                  </span>
                </span>
              </div>
            </a>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-2">
            <button
              onClick={() => scrollToSection('discover')}
              className="px-3.5 py-2 text-sm font-medium text-slate-300 hover:text-white rounded-lg hover:bg-white/[0.05] transition-colors cursor-pointer"
            >
              Discover
            </button>
            <button
              onClick={() => scrollToSection('how-it-works')}
              className="px-3.5 py-2 text-sm font-medium text-slate-300 hover:text-white rounded-lg hover:bg-white/[0.05] transition-colors cursor-pointer"
            >
              How It Works
            </button>
            <button
              onClick={() => scrollToSection('showcase')}
              className="px-3.5 py-2 text-sm font-medium text-slate-300 hover:text-white rounded-lg hover:bg-white/[0.05] transition-colors cursor-pointer"
            >
              Local Stores
            </button>
            <button
              onClick={() => scrollToSection('benefits')}
              className="px-3.5 py-2 text-sm font-medium text-slate-300 hover:text-white rounded-lg hover:bg-white/[0.05] transition-colors cursor-pointer"
            >
              Benefits
            </button>
          </nav>

          {/* Right Action Buttons & Cart Trigger */}
          <div className="flex items-center gap-2.5 sm:gap-3.5">
            
            {/* Live Cart Counter Trigger with Micro-Interaction */}
            <button
              onClick={() => setIsCartDrawerOpen(true)}
              aria-label={`View cart with ${totalCount} items`}
              className={`relative flex items-center gap-2 px-3 py-1.5 rounded-lg border text-sm font-medium transition-all duration-200 cursor-pointer ${
                isAnimatingCart
                  ? 'scale-105 border-emerald-400/60 bg-emerald-500/20 text-emerald-300 shadow-glow-sm shadow-emerald-500/30 ring-2 ring-emerald-500/40'
                  : totalCount > 0
                  ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300 hover:bg-emerald-500/15'
                  : 'border-white/10 bg-white/[0.03] text-slate-300 hover:bg-white/[0.07] hover:text-white'
              }`}
            >
              <ShoppingBag className={`w-4 h-4 transition-transform duration-200 ${isAnimatingCart ? 'rotate-12 scale-110 text-emerald-400' : ''}`} />
              <span className="hidden xs:inline">Cart</span>
              <span className={`inline-flex items-center justify-center min-w-[20px] h-5 px-1 text-xs font-bold rounded-full transition-all duration-200 ${
                totalCount > 0 
                  ? 'bg-emerald-500 text-zinc-950 shadow-sm' 
                  : 'bg-zinc-800 text-slate-400'
              }`}>
                {totalCount}
              </span>
            </button>

            {/* Sign In Button */}
            <button 
              onClick={() => alert('Sign In is simulated in this assessment demo.')}
              className="hidden sm:inline-flex text-sm font-medium text-slate-300 hover:text-white px-3 py-1.5 rounded-lg hover:bg-white/[0.05] transition-colors cursor-pointer"
            >
              Sign In
            </button>

            {/* Primary CTA */}
            <button
              onClick={() => scrollToSection('discover')}
              className="group flex items-center gap-1.5 text-xs sm:text-sm font-semibold bg-emerald-500 hover:bg-emerald-400 text-zinc-950 px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-lg shadow-sm hover:shadow-glow-sm hover:shadow-emerald-500/25 transition-all duration-200 active:scale-95 cursor-pointer"
            >
              <span>Get Started</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle navigation menu"
              className="md:hidden p-2 text-slate-400 hover:text-white rounded-lg hover:bg-white/[0.05] transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-white/[0.08] flex flex-col gap-2 animate-fade-in">
            <button
              onClick={() => scrollToSection('discover')}
              className="flex items-center justify-between px-4 py-2.5 text-sm font-medium text-slate-200 hover:bg-white/[0.06] rounded-lg transition-colors text-left"
            >
              <span>Discover Products</span>
              <ArrowRight className="w-4 h-4 text-slate-500" />
            </button>
            <button
              onClick={() => scrollToSection('how-it-works')}
              className="flex items-center justify-between px-4 py-2.5 text-sm font-medium text-slate-200 hover:bg-white/[0.06] rounded-lg transition-colors text-left"
            >
              <span>How It Works</span>
              <ArrowRight className="w-4 h-4 text-slate-500" />
            </button>
            <button
              onClick={() => scrollToSection('showcase')}
              className="flex items-center justify-between px-4 py-2.5 text-sm font-medium text-slate-200 hover:bg-white/[0.06] rounded-lg transition-colors text-left"
            >
              <span>Local Stores</span>
              <ArrowRight className="w-4 h-4 text-slate-500" />
            </button>
            <button
              onClick={() => scrollToSection('benefits')}
              className="flex items-center justify-between px-4 py-2.5 text-sm font-medium text-slate-200 hover:bg-white/[0.06] rounded-lg transition-colors text-left"
            >
              <span>Benefits</span>
              <ArrowRight className="w-4 h-4 text-slate-500" />
            </button>

            <div className="pt-2 border-t border-white/[0.08] flex items-center justify-between px-4">
              <button 
                onClick={() => alert('Sign In is simulated in this demo.')}
                className="text-sm font-medium text-slate-300 hover:text-white py-2"
              >
                Sign In
              </button>
              <div className="text-xs text-emerald-400 flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5" />
                <span>Radius: 2.0 km active</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
