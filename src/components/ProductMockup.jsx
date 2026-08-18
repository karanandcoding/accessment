import React from 'react';
import { 
  Search, 
  Store, 
  Clock, 
  MapPin, 
  ShoppingBag, 
  Plus, 
  Check, 
  ChevronRight
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { MOCK_PRODUCTS, NEARBY_STORES, CATEGORIES } from '../data/mockData';

export default function ProductMockup() {
  const {
    totalCount,
    subtotal,
    activeStoreId,
    setActiveStoreId,
    selectedCategory,
    setSelectedCategory,
    searchQuery,
    setSearchQuery,
    addToCart,
    getItemQuantity,
    recentlyAddedId,
    isAnimatingCart,
    setIsCartDrawerOpen
  } = useCart();

  // Filter products based on active store, category, and search query
  const filteredProducts = MOCK_PRODUCTS.filter(product => {
    const matchesStore = activeStoreId === 'all' || product.storeId === activeStoreId;
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    const matchesSearch = searchQuery === '' || 
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStore && matchesCategory && matchesSearch;
  });

  const activeStore = NEARBY_STORES.find(s => s.id === activeStoreId) || NEARBY_STORES[1];

  return (
    <div className="relative w-full max-w-2xl mx-auto">
      
      {/* Ambient background glow behind the mockup */}
      <div className="absolute -inset-1 bg-gradient-to-r from-emerald-500/20 via-teal-500/10 to-emerald-500/20 rounded-2xl blur-xl opacity-75 -z-10 group-hover:opacity-100 transition-opacity duration-500" />

      {/* Main Mockup Container / Frame */}
      <div className="rounded-2xl border border-white/[0.12] bg-[#0c0e17]/95 backdrop-blur-2xl shadow-2xl overflow-hidden text-left transition-all duration-300">
        
        {/* Mockup Top Window Bar */}
        <div className="px-3.5 sm:px-4 py-2.5 sm:py-3 bg-[#111522] border-b border-white/[0.08] flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <div className="flex gap-1.5 shrink-0">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
            </div>
            <div className="flex items-center gap-1.5 min-w-0">
              <span className="text-[11px] font-mono text-slate-400 truncate">
                quickpick.local / demo-hub
              </span>
              <span className="hidden sm:inline-block text-[9px] font-medium px-1.5 py-0.2 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                Interactive Demo
              </span>
            </div>
          </div>

          {/* Quick Mockup Cart Pill */}
          <button
            onClick={() => setIsCartDrawerOpen(true)}
            aria-label={`Open shopping cart with ${totalCount} items`}
            className={`flex items-center gap-2 px-2.5 py-1 rounded-lg text-xs font-semibold border transition-all duration-200 cursor-pointer shrink-0 ${
              isAnimatingCart
                ? 'scale-105 bg-emerald-500/30 text-emerald-300 border-emerald-400 shadow-glow-sm shadow-emerald-500/40'
                : 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20 hover:bg-emerald-500/20'
            }`}
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>Cart</span>
            <span className="px-1.5 py-0.2 bg-emerald-500 text-zinc-950 rounded-full font-bold text-[10px]">
              {totalCount}
            </span>
            {totalCount > 0 && (
              <span className="text-slate-300 font-mono hidden xs:inline border-l border-emerald-500/20 pl-1.5">
                ₹{subtotal}
              </span>
            )}
          </button>
        </div>

        {/* Mockup Inner Body */}
        <div className="p-3.5 sm:p-5 space-y-3.5 sm:space-y-4">
          
          {/* Subtle Demo Notice Pill */}
          <div className="flex items-center justify-between text-[11px] text-slate-400 bg-[#141926]/80 px-2.5 py-1 rounded-lg border border-white/[0.05]">
            <span className="text-slate-300 font-medium truncate">
              Interactive demo &bull; Sample stores &amp; catalog
            </span>
            <span className="text-emerald-400 shrink-0 font-mono text-[10px]">
              Radius: 1.5 km
            </span>
          </div>

          {/* Search Header */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5 sm:gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
              <input
                type="text"
                placeholder="Search products in your neighborhood..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 text-xs sm:text-sm bg-[#161b29] border border-white/[0.08] focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 rounded-xl text-white placeholder:text-slate-500 focus:outline-none transition-all"
              />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-white"
                >
                  Clear
                </button>
              )}
            </div>

            <div className="hidden xs:flex items-center gap-1.5 text-xs text-slate-400 shrink-0 bg-[#161b29] px-2.5 py-1.5 rounded-lg border border-white/[0.06]">
              <MapPin className="w-3.5 h-3.5 text-emerald-400" />
              <span>Demo Radius:</span>
              <span className="text-white font-medium">1.5 km</span>
            </div>
          </div>

          {/* Nearby Stores Selector */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-1.5">
                <Store className="w-3.5 h-3.5 text-emerald-400" />
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300">
                  Nearby Stores ({NEARBY_STORES.length})
                </h4>
              </div>
              <span className="text-[10px] text-slate-500 hidden xs:inline">Select store to filter items</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {NEARBY_STORES.map((store) => {
                const isSelected = activeStoreId === store.id;
                return (
                  <button
                    key={store.id}
                    onClick={() => setActiveStoreId(store.id)}
                    className={`p-2.5 rounded-xl border text-left transition-all duration-200 relative cursor-pointer ${
                      isSelected
                        ? 'border-emerald-500/50 bg-emerald-500/10 shadow-sm'
                        : 'border-white/[0.06] bg-[#121622] hover:bg-[#161b29] hover:border-white/10'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-1 mb-1">
                      <h5 className={`text-xs font-bold truncate ${isSelected ? 'text-emerald-300' : 'text-slate-200'}`}>
                        {store.name}
                      </h5>
                      <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[9px] font-semibold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 shrink-0">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        Open
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5 text-[10px] text-slate-400">
                      <span className="flex items-center gap-0.5 text-slate-300">
                        <MapPin className="w-2.5 h-2.5 text-emerald-400" />
                        {store.distance}
                      </span>
                      <span>&bull;</span>
                      <span className="truncate">{store.category}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Category Filter Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar border-b border-white/[0.06]">
            <button
              onClick={() => setActiveStoreId('all')}
              className={`text-[11px] px-2.5 py-1 rounded-lg shrink-0 font-medium transition-colors cursor-pointer ${
                activeStoreId === 'all'
                  ? 'bg-white/10 text-white font-semibold'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              All Stores
            </button>
            <span className="text-white/20">|</span>
            {CATEGORIES.map((cat) => {
              const isCatActive = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`text-[11px] px-2.5 py-1 rounded-lg shrink-0 font-medium transition-all cursor-pointer ${
                    isCatActive
                      ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-semibold'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-white/[0.04]'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          {/* Product Cards Grid */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-[11px] text-slate-400">
              <span className="truncate">Showing items from <strong className="text-emerald-400">{activeStoreId === 'all' ? 'All Nearby Stores' : activeStore.name}</strong></span>
              <span className="shrink-0 ml-2">{filteredProducts.length} items</span>
            </div>

            {filteredProducts.length === 0 ? (
              <div className="py-8 text-center bg-[#121622] rounded-xl border border-dashed border-white/10">
                <p className="text-xs text-slate-400">No products found matching your search.</p>
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory('all');
                    setActiveStoreId('all');
                  }}
                  className="mt-2 text-xs text-emerald-400 hover:underline cursor-pointer"
                >
                  Reset all filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-[300px] overflow-y-auto pr-1">
                {filteredProducts.slice(0, 6).map((product) => {
                  const quantity = getItemQuantity(product.id);
                  const isJustAdded = recentlyAddedId === product.id;

                  return (
                    <div
                      key={product.id}
                      className={`p-3 rounded-xl border transition-all duration-200 flex items-center justify-between gap-3 relative group ${
                        isJustAdded
                          ? 'border-emerald-500/60 bg-emerald-500/10 shadow-glow-sm shadow-emerald-500/20'
                          : quantity > 0
                          ? 'border-emerald-500/30 bg-[#141926]'
                          : 'border-white/[0.06] bg-[#121622] hover:border-white/15 hover:bg-[#161b29]'
                      }`}
                    >
                      {/* Left: Emoji / Visual + Name + Unit */}
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div className="w-10 h-10 rounded-xl bg-black/40 border border-white/[0.08] flex items-center justify-center text-xl shrink-0 group-hover:scale-105 transition-transform">
                          <span>{product.emoji}</span>
                        </div>
                        <div className="min-w-0">
                          <h6 className="text-xs font-semibold text-white truncate group-hover:text-emerald-300 transition-colors">
                            {product.name}
                          </h6>
                          <p className="text-[10px] text-slate-400 truncate">
                            {product.unit}
                          </p>
                          <div className="flex items-center gap-1.5 mt-0.5">
                            <span className="text-xs font-bold text-emerald-400 font-mono">
                              ₹{product.price}
                            </span>
                            {product.originalPrice && (
                              <span className="text-[10px] text-slate-500 line-through">
                                ₹{product.originalPrice}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Right: Meaningful Add Button Micro-Interaction */}
                      <div className="shrink-0">
                        <button
                          onClick={() => addToCart(product)}
                          aria-label={`Add ${product.name} to cart`}
                          className={`relative flex items-center justify-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-bold transition-all duration-200 active:scale-90 cursor-pointer ${
                            isJustAdded
                              ? 'bg-emerald-400 text-zinc-950 scale-105 ring-2 ring-emerald-300 shadow-glow-sm shadow-emerald-500/50'
                              : quantity > 0
                              ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 hover:bg-emerald-500/30'
                              : 'bg-white/[0.08] text-slate-200 hover:bg-emerald-500 hover:text-zinc-950 border border-white/[0.08]'
                          }`}
                        >
                          {isJustAdded ? (
                            <>
                              <Check className="w-3.5 h-3.5 stroke-[3]" />
                              <span>Added</span>
                            </>
                          ) : quantity > 0 ? (
                            <>
                              <span>+{quantity}</span>
                              <Plus className="w-3 h-3" />
                            </>
                          ) : (
                            <>
                              <Plus className="w-3.5 h-3.5" />
                              <span>Add</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Quick Mockup Footer summary bar */}
          <div className="pt-2 border-t border-white/[0.06] flex items-center justify-between text-[11px] text-slate-400">
            <span className="flex items-center gap-1 text-slate-300">
              <Clock className="w-3 h-3 text-emerald-400" />
              <span>Est. Delivery: <strong>10–20 mins</strong></span>
            </span>
            <button
              onClick={() => setIsCartDrawerOpen(true)}
              className="text-emerald-400 hover:text-emerald-300 font-semibold flex items-center gap-1 group/btn cursor-pointer"
            >
              <span>View Cart & Summary</span>
              <ChevronRight className="w-3 h-3 transition-transform group-hover/btn:translate-x-0.5" />
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}
