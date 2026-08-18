import React from 'react';
import { 
  X, 
  ShoppingBag, 
  Plus, 
  Minus, 
  Trash2, 
  ArrowRight, 
  Clock, 
  CheckCircle, 
  MapPin, 
  Store 
} from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function CartDrawer() {
  const {
    cartItems,
    totalCount,
    subtotal,
    deliveryFee,
    grandTotal,
    isCartDrawerOpen,
    setIsCartDrawerOpen,
    addToCart,
    removeFromCart,
    clearCart,
    orderStatus,
    setOrderStatus,
    simulateCheckout,
    stores,
    activeStoreId
  } = useCart();

  if (!isCartDrawerOpen) return null;

  const currentStore = stores.find(s => s.id === activeStoreId) || stores[1];

  return (
    <div className="fixed inset-0 z-50 overflow-hidden animate-fade-in">
      
      {/* Backdrop */}
      <div 
        onClick={() => setIsCartDrawerOpen(false)}
        className="absolute inset-0 bg-black/70 backdrop-blur-sm transition-opacity cursor-pointer"
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-6 sm:pl-10">
        <div className="w-screen max-w-md bg-[#0e111c] border-l border-white/[0.1] shadow-2xl flex flex-col justify-between">
          
          {/* Drawer Header */}
          <div className="p-4 sm:p-5 border-b border-white/[0.08] flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                <ShoppingBag className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white">Your Local Cart</h3>
                <span className="text-xs text-slate-400">
                  {totalCount} {totalCount === 1 ? 'item' : 'items'} selected
                </span>
              </div>
            </div>

            <button
              onClick={() => setIsCartDrawerOpen(false)}
              aria-label="Close cart drawer"
              className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/[0.05] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Store Info Banner inside Cart */}
          <div className="px-4 sm:px-5 py-2.5 bg-[#141928] border-b border-white/[0.06] flex items-center justify-between text-xs">
            <div className="flex items-center gap-1.5 text-slate-300 truncate">
              <Store className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <span className="font-semibold truncate">{currentStore.name}</span>
            </div>
            <div className="flex items-center gap-1 text-slate-400 shrink-0 ml-2">
              <Clock className="w-3 h-3 text-emerald-400" />
              <span>{currentStore.deliveryTime}</span>
            </div>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-3">
            {cartItems.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-3 py-12">
                <div className="w-14 h-14 rounded-2xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-slate-500">
                  <ShoppingBag className="w-6 h-6" />
                </div>
                <h4 className="text-sm font-semibold text-white">Your cart is currently empty</h4>
                <p className="text-xs text-slate-400 max-w-xs">
                  Discover items from {currentStore.name} or other nearby stores and click &ldquo;+ Add&rdquo;.
                </p>
                <button
                  onClick={() => setIsCartDrawerOpen(false)}
                  className="mt-2 px-4 py-2 rounded-lg bg-emerald-500 text-zinc-950 font-bold text-xs hover:bg-emerald-400 transition-colors cursor-pointer"
                >
                  Browse Products
                </button>
              </div>
            ) : (
              <div className="space-y-2.5">
                {cartItems.map((item) => (
                  <div
                    key={item.id}
                    className="p-3 rounded-xl bg-[#141827] border border-white/[0.06] flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-10 h-10 rounded-lg bg-black/40 border border-white/[0.06] flex items-center justify-center text-xl shrink-0">
                        {item.emoji}
                      </div>
                      <div className="min-w-0">
                        <h5 className="text-xs font-semibold text-white truncate">
                          {item.name}
                        </h5>
                        <p className="text-[10px] text-slate-400">
                          {item.unit}
                        </p>
                        <span className="text-xs font-bold text-emerald-400 font-mono">
                          ₹{item.price * item.quantity}
                        </span>
                      </div>
                    </div>

                    {/* Quantity Selector */}
                    <div className="flex items-center gap-1.5 shrink-0 bg-black/30 p-1 rounded-lg border border-white/[0.06]">
                      <button
                        onClick={() => removeFromCart(item.id)}
                        aria-label={`Decrease quantity of ${item.name}`}
                        className="w-6 h-6 rounded bg-white/10 hover:bg-white/20 text-slate-200 flex items-center justify-center transition-colors cursor-pointer"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="text-xs font-bold text-white w-4 text-center font-mono">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => addToCart(item)}
                        aria-label={`Increase quantity of ${item.name}`}
                        className="w-6 h-6 rounded bg-emerald-500/30 hover:bg-emerald-500/40 text-emerald-300 flex items-center justify-center transition-colors cursor-pointer"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                ))}

                <div className="pt-2 flex justify-end">
                  <button
                    onClick={clearCart}
                    className="text-[11px] text-slate-500 hover:text-rose-400 flex items-center gap-1 transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-3 h-3" />
                    <span>Clear Cart</span>
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Drawer Footer & Checkout Action */}
          {cartItems.length > 0 && (
            <div className="p-4 sm:p-5 bg-[#101422] border-t border-white/[0.08] space-y-4">
              {/* Calculation Summary */}
              <div className="space-y-1.5 text-xs">
                <div className="flex items-center justify-between text-slate-400">
                  <span>Subtotal</span>
                  <span className="font-mono text-slate-200">₹{subtotal}</span>
                </div>
                <div className="flex items-center justify-between text-slate-400">
                  <span>Demo Delivery Fee</span>
                  <span className="font-mono text-emerald-400">₹{deliveryFee}</span>
                </div>
                <div className="flex items-center justify-between text-sm font-bold text-white pt-2 border-t border-white/[0.06]">
                  <span>Total Amount</span>
                  <span className="font-mono text-emerald-400 text-lg">₹{grandTotal}</span>
                </div>
              </div>

              {/* Order Status or Checkout Button */}
              {orderStatus === 'confirmed' ? (
                <div className="p-3 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-center space-y-1.5 animate-fade-in">
                  <div className="flex items-center justify-center gap-1.5 text-emerald-400 font-bold text-xs">
                    <CheckCircle className="w-4 h-4" />
                    <span>Demo Order Placed with {currentStore.name}!</span>
                  </div>
                  <p className="text-[11px] text-slate-300">
                    Simulated dispatch in progress. Estimated arrival in <strong>15 mins</strong>.
                  </p>
                  <button
                    onClick={() => setOrderStatus('idle')}
                    className="text-[10px] text-emerald-400 underline cursor-pointer"
                  >
                    Reset Demo
                  </button>
                </div>
              ) : (
                <button
                  onClick={simulateCheckout}
                  disabled={orderStatus === 'processing'}
                  className={`w-full py-3.5 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all duration-200 shadow-md ${
                    orderStatus === 'processing'
                      ? 'bg-emerald-600 text-zinc-950 animate-pulse'
                      : 'bg-emerald-500 hover:bg-emerald-400 text-zinc-950 shadow-emerald-500/25 hover:shadow-glow-sm hover:shadow-emerald-500/40 cursor-pointer active:scale-98'
                  }`}
                >
                  {orderStatus === 'processing' ? (
                    <>
                      <div className="w-4 h-4 border-2 border-zinc-950 border-t-transparent rounded-full animate-spin" />
                      <span>Transmitting Demo Order...</span>
                    </>
                  ) : (
                    <>
                      <span>Place Local Order (₹{grandTotal})</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              )}

              <div className="flex items-center justify-center gap-1 text-[10px] text-slate-500">
                <MapPin className="w-3 h-3 text-slate-400" />
                <span>Simulated hyperlocal dispatch within 2 km radius</span>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
