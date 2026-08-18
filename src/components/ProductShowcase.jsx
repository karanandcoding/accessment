import React, { useState } from 'react';
import { 
  Store, 
  ShoppingBag, 
  MapPin, 
  Clock, 
  Search, 
  Plus, 
  Minus, 
  CheckCircle, 
  ArrowRight,
  Sparkles
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { NEARBY_STORES, MOCK_PRODUCTS } from '../data/mockData';

export default function ProductShowcase() {
  const {
    cartItems,
    totalCount,
    subtotal,
    deliveryFee,
    grandTotal,
    activeStoreId,
    setActiveStoreId,
    addToCart,
    removeFromCart,
    getItemQuantity,
    recentlyAddedId,
    orderStatus,
    simulateCheckout,
    setOrderStatus
  } = useCart();

  const [activeTab, setActiveTab] = useState('browse'); // 'browse' | 'stores'
  const [localSearch, setLocalSearch] = useState('');

  const currentStore = NEARBY_STORES.find(s => s.id === activeStoreId) || NEARBY_STORES[1];

  const showcaseProducts = MOCK_PRODUCTS.filter(p => {
    const matchesStore = activeStoreId === 'all' || p.storeId === activeStoreId;
    const matchesSearch = localSearch === '' || p.name.toLowerCase().includes(localSearch.toLowerCase());
    return matchesStore && matchesSearch;
  });

  return (
    <section className="py-20 sm:py-28 relative border-t border-white/[0.08] overflow-hidden" id="showcase">
      
      {/* Background radial gradient */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-emerald-500/[0.06] blur-[150px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Interactive Platform Demo</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Everything you need, <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-300">
              right around the corner.
            </span>
          </h2>

          <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Experience the neighborhood ordering flow. Discover sample stores, browse the demo inventory, and test a simulated local checkout.
          </p>
        </div>

        {/* Large QuickPick Interface Showcase Container */}
        <div className="rounded-2xl border border-white/[0.12] bg-[#0c0e17] shadow-2xl overflow-hidden backdrop-blur-xl">
          
          {/* Top Interface Bar */}
          <div className="px-4 sm:px-5 py-3.5 bg-[#121624] border-b border-white/[0.08] flex flex-wrap items-center justify-between gap-3">
            
            {/* Store Breadcrumb / Info */}
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0">
                <Store className="w-4 h-4" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-white">
                    {activeStoreId === 'all' ? 'All Demo Stores' : currentStore.name}
                  </span>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-400 font-semibold border border-emerald-500/30">
                    Demo Catalog
                  </span>
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-400">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-emerald-400" />
                    {activeStoreId === 'all' ? 'Neighborhood Radius' : currentStore.distance}
                  </span>
                  <span>&bull;</span>
                  <span>{activeStoreId === 'all' ? 'Multiple Outlets' : currentStore.deliveryTime}</span>
                </div>
              </div>
            </div>

            {/* Quick Action Navigation Tabs inside Showcase */}
            <div className="flex items-center gap-1 bg-[#181d2d] p-1 rounded-xl border border-white/[0.08]">
              <button
                onClick={() => setActiveTab('browse')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  activeTab === 'browse'
                    ? 'bg-emerald-500 text-zinc-950 shadow-sm'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Browse Catalog
              </button>
              <button
                onClick={() => setActiveTab('stores')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  activeTab === 'stores'
                    ? 'bg-emerald-500 text-zinc-950 shadow-sm'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Switch Stores ({NEARBY_STORES.length})
              </button>
            </div>
          </div>

          {/* Main Interface Content Split: Store/Products on Left (8 cols), Live Cart on Right (4 cols) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[500px]">
            
            {/* LEFT / CENTER: Store Discovery & Product Browser (8 cols) */}
            <div className="lg:col-span-7 xl:col-span-8 p-4 sm:p-6 border-b lg:border-b-0 lg:border-r border-white/[0.08] space-y-5">
              
              {activeTab === 'stores' ? (
                /* Store Switcher Tab View */
                <div className="space-y-4 animate-fade-in">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold uppercase tracking-wider text-slate-300">
                      Select Local Store
                    </h3>
                    <span className="text-xs text-emerald-400">All within 2.0 km</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {NEARBY_STORES.map((store) => {
                      const isSelected = activeStoreId === store.id;
                      return (
                        <div
                          key={store.id}
                          onClick={() => {
                            setActiveStoreId(store.id);
                            setActiveTab('browse');
                          }}
                          className={`p-4 rounded-xl border cursor-pointer transition-all duration-200 ${
                            isSelected
                              ? 'border-emerald-500 bg-emerald-500/15 shadow-glow-sm shadow-emerald-500/20'
                              : 'border-white/[0.08] bg-[#121624] hover:bg-[#161c2e] hover:border-white/15'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-1 mb-2">
                            <h4 className="font-bold text-sm text-white">{store.name}</h4>
                            <span className="text-[10px] px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-semibold">
                              {store.rating} ★
                            </span>
                          </div>
                          <p className="text-xs text-slate-400 line-clamp-2 mb-3">
                            {store.tagline}
                          </p>
                          <div className="flex items-center justify-between text-xs pt-2 border-t border-white/[0.06] text-slate-300">
                            <span>{store.distance}</span>
                            <span className="text-emerald-400 font-medium">{store.deliveryTime}</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ) : (
                /* Product Browser Tab View */
                <div className="space-y-4">
                  {/* Search and Store Pill Bar */}
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                    <div className="relative flex-1">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                      <input
                        type="text"
                        placeholder="Search milk, bread, apples, snacks..."
                        value={localSearch}
                        onChange={(e) => setLocalSearch(e.target.value)}
                        className="w-full pl-9 pr-4 py-2 text-xs sm:text-sm bg-[#141827] border border-white/[0.08] focus:border-emerald-500/60 rounded-xl text-white placeholder:text-slate-500 focus:outline-none"
                      />
                    </div>

                    {/* Quick store tags */}
                    <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
                      <button
                        onClick={() => setActiveStoreId('all')}
                        className={`text-xs px-2.5 py-1.5 rounded-lg shrink-0 font-medium transition-colors cursor-pointer ${
                          activeStoreId === 'all'
                            ? 'bg-white/15 text-white font-bold'
                            : 'bg-[#141827] text-slate-400 hover:text-white border border-white/[0.06]'
                        }`}
                      >
                        All Stores
                      </button>
                      {NEARBY_STORES.map(s => (
                        <button
                          key={s.id}
                          onClick={() => setActiveStoreId(s.id)}
                          className={`text-xs px-2.5 py-1.5 rounded-lg shrink-0 font-medium transition-all cursor-pointer ${
                            activeStoreId === s.id
                              ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-bold'
                              : 'bg-[#141827] text-slate-400 hover:text-white border border-white/[0.06]'
                          }`}
                        >
                          {s.name.split(' ')[0]}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Product Cards Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3">
                    {showcaseProducts.map((product) => {
                      const qty = getItemQuantity(product.id);
                      const isRecentlyAdded = recentlyAddedId === product.id;

                      return (
                        <div
                          key={product.id}
                          className={`p-3.5 rounded-xl border transition-all duration-200 flex flex-col justify-between group ${
                            isRecentlyAdded
                              ? 'border-emerald-400/80 bg-emerald-500/10 ring-1 ring-emerald-400 shadow-glow-sm shadow-emerald-500/20'
                              : qty > 0
                              ? 'border-emerald-500/30 bg-[#141928]'
                              : 'border-white/[0.06] bg-[#121624] hover:bg-[#161c2e] hover:border-white/15'
                          }`}
                        >
                          <div>
                            <div className="flex items-start justify-between gap-2 mb-2">
                              <div className="w-11 h-11 rounded-xl bg-black/40 border border-white/[0.08] flex items-center justify-center text-2xl group-hover:scale-105 transition-transform">
                                {product.emoji}
                              </div>
                              <span className="text-[10px] px-2 py-0.5 rounded-full bg-white/[0.06] text-slate-300 font-medium">
                                {product.tag}
                              </span>
                            </div>

                            <h4 className="text-sm font-semibold text-white group-hover:text-emerald-300 transition-colors">
                              {product.name}
                            </h4>
                            <p className="text-xs text-slate-400 mb-2">
                              {product.unit}
                            </p>
                          </div>

                          <div className="flex items-center justify-between pt-2 border-t border-white/[0.06]">
                            <div className="flex items-baseline gap-1.5">
                              <span className="text-sm font-bold text-emerald-400 font-mono">
                                ₹{product.price}
                              </span>
                              {product.originalPrice && (
                                <span className="text-[11px] text-slate-500 line-through">
                                  ₹{product.originalPrice}
                                </span>
                              )}
                            </div>

                            <button
                              onClick={() => addToCart(product)}
                              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all duration-200 flex items-center gap-1 active:scale-95 cursor-pointer ${
                                isRecentlyAdded
                                  ? 'bg-emerald-400 text-zinc-950 scale-105'
                                  : qty > 0
                                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 hover:bg-emerald-500/30'
                                  : 'bg-white/[0.08] text-slate-200 hover:bg-emerald-500 hover:text-zinc-950'
                              }`}
                            >
                              {isRecentlyAdded ? (
                                <>
                                  <CheckCircle className="w-3.5 h-3.5 stroke-[3]" />
                                  <span>Added</span>
                                </>
                              ) : qty > 0 ? (
                                <>
                                  <span>+{qty}</span>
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
                </div>
              )}
            </div>

            {/* RIGHT: Live Order Summary & Real-time Checkout Simulation (4-5 cols) */}
            <div className="lg:col-span-5 xl:col-span-4 p-4 sm:p-6 bg-[#0e111c] flex flex-col justify-between space-y-6">
              
              <div className="space-y-4">
                {/* Header with Cart Count */}
                <div className="flex items-center justify-between pb-3 border-b border-white/[0.08]">
                  <div className="flex items-center gap-2">
                    <ShoppingBag className="w-4 h-4 text-emerald-400" />
                    <h3 className="text-sm font-bold text-white uppercase tracking-wider">
                      Order Summary
                    </h3>
                  </div>
                  <span className={`text-xs font-bold px-2 py-0.5 rounded-full transition-colors ${
                    totalCount > 0 ? 'bg-emerald-500 text-zinc-950' : 'bg-white/10 text-slate-400'
                  }`}>
                    {totalCount} {totalCount === 1 ? 'item' : 'items'}
                  </span>
                </div>

                {/* Item List */}
                {cartItems.length === 0 ? (
                  <div className="py-12 text-center space-y-2 border border-dashed border-white/10 rounded-xl">
                    <ShoppingBag className="w-8 h-8 text-slate-600 mx-auto" />
                    <p className="text-xs text-slate-400">Your neighborhood cart is empty.</p>
                    <p className="text-[11px] text-slate-500">Click &ldquo;+ Add&rdquo; on any product on the left to start.</p>
                  </div>
                ) : (
                  <div className="space-y-2.5 max-h-[220px] overflow-y-auto pr-1">
                    {cartItems.map((item) => (
                      <div
                        key={item.id}
                        className="p-2.5 rounded-lg bg-[#141926] border border-white/[0.06] flex items-center justify-between gap-2"
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <span className="text-base">{item.emoji}</span>
                          <div className="min-w-0">
                            <h5 className="text-xs font-medium text-white truncate">
                              {item.name}
                            </h5>
                            <span className="text-[10px] text-emerald-400 font-mono">
                              ₹{item.price * item.quantity} (₹{item.price} each)
                            </span>
                          </div>
                        </div>

                        {/* Quantity controls */}
                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            onClick={() => removeFromCart(item.id)}
                            className="w-6 h-6 rounded bg-white/10 hover:bg-white/20 text-slate-300 flex items-center justify-center transition-colors cursor-pointer"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-xs font-bold text-white w-4 text-center">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => addToCart(item)}
                            className="w-6 h-6 rounded bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 flex items-center justify-center transition-colors cursor-pointer"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Price Breakdown */}
                {cartItems.length > 0 && (
                  <div className="pt-3 border-t border-white/[0.08] space-y-1.5 text-xs">
                    <div className="flex items-center justify-between text-slate-400">
                      <span>Item Subtotal</span>
                      <span className="font-mono text-slate-200">₹{subtotal}</span>
                    </div>
                    <div className="flex items-center justify-between text-slate-400">
                      <span>Hyperlocal Delivery Fee</span>
                      <span className="font-mono text-emerald-400">₹{deliveryFee} (Within 2km)</span>
                    </div>
                    <div className="flex items-center justify-between text-sm font-bold text-white pt-2 border-t border-white/[0.06]">
                      <span>Grand Total</span>
                      <span className="font-mono text-emerald-400 text-base">₹{grandTotal}</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Order Status Tracker & Interactive Checkout Button */}
              <div className="space-y-3 pt-2">
                {orderStatus === 'confirmed' ? (
                  <div className="p-3.5 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-center space-y-2 animate-pop-in">
                    <div className="w-9 h-9 rounded-full bg-emerald-500 text-zinc-950 flex items-center justify-center mx-auto shadow-glow-sm">
                      <CheckCircle className="w-5 h-5 stroke-[2.5]" />
                    </div>
                    <h4 className="text-xs font-bold text-emerald-300 uppercase tracking-wider">
                      Demo Order Placed with {currentStore.name}!
                    </h4>
                    <p className="text-[11px] text-slate-300">
                      Simulated dispatch in progress. Estimated arrival in <strong>15 mins</strong>.
                    </p>
                    <button
                      onClick={() => setOrderStatus('idle')}
                      className="text-[11px] font-semibold text-emerald-400 hover:text-emerald-300 underline cursor-pointer"
                    >
                      Place another demo order
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={simulateCheckout}
                    disabled={cartItems.length === 0 || orderStatus === 'processing'}
                    className={`w-full py-3.5 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all duration-200 shadow-md ${
                      cartItems.length === 0
                        ? 'bg-white/[0.05] text-slate-500 border border-white/[0.06] cursor-not-allowed'
                        : orderStatus === 'processing'
                        ? 'bg-emerald-600 text-zinc-950 animate-pulse'
                        : 'bg-emerald-500 hover:bg-emerald-400 text-zinc-950 shadow-emerald-500/25 hover:shadow-glow-sm hover:shadow-emerald-500/40 active:scale-98 cursor-pointer'
                    }`}
                  >
                    {orderStatus === 'processing' ? (
                      <>
                        <div className="w-4 h-4 border-2 border-zinc-950 border-t-transparent rounded-full animate-spin" />
                        <span>Sending to {currentStore.name}...</span>
                      </>
                    ) : (
                      <>
                        <span>Place Local Order</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                )}

                <div className="flex items-center justify-center gap-1.5 text-[11px] text-slate-500">
                  <Clock className="w-3 h-3 text-slate-400" />
                  <span>Demonstration catalog &bull; Interactive simulated ordering</span>
                </div>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
