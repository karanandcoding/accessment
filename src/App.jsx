import React from 'react';
import { CartProvider } from './context/CartContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductShowcase from './components/ProductShowcase';
import HowItWorks from './components/HowItWorks';
import Benefits from './components/Benefits';
import FinalCTA from './components/FinalCTA';
import CartDrawer from './components/CartDrawer';
import Footer from './components/Footer';

export default function App() {
  return (
    <CartProvider>
      <div className="min-h-screen bg-[#08090d] text-slate-100 flex flex-col selection:bg-emerald-500/30 selection:text-emerald-300 font-sans">
        
        {/* Navigation */}
        <Navbar />

        {/* Main Content Sections */}
        <main className="flex-1" id="discover">
          {/* Section 1 & 2: Hero + Interactive Product Mockup */}
          <Hero />

          {/* Section 5: Large Product Showcase */}
          <ProductShowcase />

          {/* Section 6: How It Works */}
          <HowItWorks />

          {/* Section 7: Benefits / Value Proposition */}
          <Benefits />

          {/* Section 8: Final CTA */}
          <FinalCTA />
        </main>

        {/* Global Reactive Cart Slide-over Drawer */}
        <CartDrawer />

        {/* Footer */}
        <Footer />

      </div>
    </CartProvider>
  );
}
