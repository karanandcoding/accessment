# QuickPick — Hyperlocal Shopping Platform Homepage

A premium, production-quality, responsive homepage built for **QuickPick**, a hyperlocal shopping platform connecting users with nearby local stores, enabling real-time product discovery, and providing effortless local ordering.

Designed with a modern **Product Hunt / Linear / Stripe-grade startup aesthetic**, featuring a deep obsidian palette, vivid Emerald Mint accents, refined typography, and an interactive product visualization with responsive micro-interactions.

---

## ✨ Features

- **Split Hero Composition**: High-converting value proposition with headline (*"Shop Local. Delivered Fast."*), supporting copy, dual CTAs, and honest product trust indicators.
- **Interactive Product Visualization**:
  - Live desktop/mobile-style QuickPick application mockup.
  - Interactive store selector with real-time radius metrics (**Sharma General Store**, **Fresh Mart**, **Local Grocery Hub**).
  - Live category filters and product search.
  - Realistic product cards with prices, units, and stock tags.
- **Meaningful Micro-Interaction**:
  - Purposeful **Add-to-Cart** interaction with smooth quantity transformation, responsive badge pulse, and real-time state synchronization across Navbar and Cart Drawer.
- **Interactive Product Showcase**:
  - Comprehensive view of neighborhood catalog discovery, itemized receipt breakdown, delivery estimation, and interactive 1-click simulated local store dispatch flow.
- **How It Works (3-Step Flow)**:
  - `01 — Discover`: Find stores and products available around you.
  - `02 — Choose`: Browse products and add what you need to your cart.
  - `03 — Order`: Place your order directly with local merchants for rapid dispatch.
- **Benefits & Value Proposition**:
  - 4 focused cards highlighting neighborhood discovery, community merchant support, zero-friction simplicity, and unified convenience.
- **Final High-Impact CTA**:
  - Neighborhood lookup input and direct exploration trigger.
- **100% Honest Product Copy**:
  - No fabricated testimonials, fake company logos, fake user counts, or fake reviews.

---

## 🛠️ Tech Stack

- **Framework**: React 19 + Vite
- **Styling**: Tailwind CSS v4 + Custom Theme Design System
- **Icons**: Lucide React
- **State Management**: React Context (`CartContext`) for global reactive shopping state

---

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation & Local Run

```bash
# Clone or navigate to the project folder
cd quickpick-homepage

# Install dependencies
npm install

# Start the local development server
npm run dev
```

### Production Build & Preview

```bash
# Create optimized production build
npm run build

# Preview the production build locally
npm run preview
```

---

## 📱 Responsive Breakpoints Tested

- Mobile: 390px (iPhone 13 / 14 / modern smartphones)
- Tablet: 768px (iPad Mini / standard tablets)
- Laptop: 1024px
- Desktop: 1440px+

---

## 📁 Architecture

```
quickpick-homepage/
├── public/
│   ├── logo.svg              # Brand vector mark
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Navbar.jsx        # Sticky header with cart trigger & responsive mobile menu
│   │   ├── Hero.jsx          # Split hero section with value proposition
│   │   ├── ProductMockup.jsx # Interactive app mockup with store switcher & add-to-cart
│   │   ├── ProductShowcase.jsx # Full-width catalog browser & order breakdown
│   │   ├── HowItWorks.jsx    # 3-step workflow with connector elements
│   │   ├── Benefits.jsx      # 4 value proposition cards
│   │   ├── FinalCTA.jsx      # High-converting neighborhood search & CTA banner
│   │   ├── CartDrawer.jsx    # Slide-over cart sheet & simulated checkout
│   │   └── Footer.jsx        # Minimal footer with links & honest attribution
│   ├── context/
│   │   └── CartContext.jsx   # Shared shopping & interaction state
│   ├── data/
│   │   └── mockData.js       # Verified local stores & product catalog mock data
│   ├── index.css             # Tailwind v4 theme tokens, custom scrollbars, animations
│   ├── App.jsx               # Application root
│   └── main.jsx              # React entrypoint
├── index.html
├── package.json
└── vite.config.js
```
