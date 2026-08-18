import React, { createContext, useContext, useState, useMemo } from 'react';
import { MOCK_PRODUCTS, NEARBY_STORES } from '../data/mockData';

const CartContext = createContext();

export function CartProvider({ children }) {
  // Initialize with 1 item for immediate realistic visual context, or 0
  const [cartItems, setCartItems] = useState([
    {
      ...MOCK_PRODUCTS[0], // Fresh Crisp Apples
      quantity: 1,
    }
  ]);
  const [activeStoreId, setActiveStoreId] = useState('store-2'); // Fresh Mart default
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState(false);
  const [isAnimatingCart, setIsAnimatingCart] = useState(false);
  const [recentlyAddedId, setRecentlyAddedId] = useState(null);
  const [orderStatus, setOrderStatus] = useState('idle'); // 'idle' | 'processing' | 'confirmed'

  // Cart total item count
  const totalCount = useMemo(() => {
    return cartItems.reduce((acc, item) => acc + item.quantity, 0);
  }, [cartItems]);

  // Cart total price
  const subtotal = useMemo(() => {
    return cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  }, [cartItems]);

  const deliveryFee = totalCount > 0 ? 15 : 0;
  const grandTotal = subtotal + deliveryFee;

  // Add to cart with micro-interaction trigger
  const addToCart = (product) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });

    // Trigger subtle visual pulse on cart icon & target item
    setRecentlyAddedId(product.id);
    setIsAnimatingCart(true);

    setTimeout(() => {
      setIsAnimatingCart(false);
    }, 600);

    setTimeout(() => {
      setRecentlyAddedId(null);
    }, 1200);
  };

  // Remove or decrement
  const removeFromCart = (productId) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === productId);
      if (!existing) return prev;
      if (existing.quantity === 1) {
        return prev.filter(item => item.id !== productId);
      }
      return prev.map(item =>
        item.id === productId ? { ...item, quantity: item.quantity - 1 } : item
      );
    });
  };

  const getItemQuantity = (productId) => {
    const item = cartItems.find(i => i.id === productId);
    return item ? item.quantity : 0;
  };

  const clearCart = () => {
    setCartItems([]);
    setOrderStatus('idle');
  };

  const simulateCheckout = () => {
    if (cartItems.length === 0) return;
    setOrderStatus('processing');
    setTimeout(() => {
      setOrderStatus('confirmed');
    }, 1200);
  };

  const value = {
    cartItems,
    totalCount,
    subtotal,
    deliveryFee,
    grandTotal,
    activeStoreId,
    setActiveStoreId,
    selectedCategory,
    setSelectedCategory,
    searchQuery,
    setSearchQuery,
    isCartDrawerOpen,
    setIsCartDrawerOpen,
    isAnimatingCart,
    recentlyAddedId,
    addToCart,
    removeFromCart,
    getItemQuantity,
    clearCart,
    orderStatus,
    setOrderStatus,
    simulateCheckout,
    stores: NEARBY_STORES,
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
