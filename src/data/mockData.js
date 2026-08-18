export const NEARBY_STORES = [
  {
    id: "store-1",
    name: "Sharma General Store",
    tagline: "Neighborhood staple for pantry & fresh grains",
    distance: "1.2 km away",
    category: "Grocery",
    deliveryTime: "15–20 mins",
    isOpen: true,
    rating: "4.8",
    itemCount: 142,
    badge: "1.2 km radius",
    accentColor: "from-emerald-500/20 to-teal-500/10",
  },
  {
    id: "store-2",
    name: "Fresh Mart",
    tagline: "Organic veggies, farm dairy & breakfast supplies",
    distance: "0.8 km away",
    category: "Grocery & Essentials",
    deliveryTime: "10–15 mins",
    isOpen: true,
    rating: "4.9",
    itemCount: 210,
    badge: "0.8 km radius",
    accentColor: "from-emerald-500/30 to-emerald-500/10",
  },
  {
    id: "store-3",
    name: "Local Grocery Hub",
    tagline: "Packaged snacks, household care & beverages",
    distance: "1.5 km away",
    category: "Daily Essentials",
    deliveryTime: "20–25 mins",
    isOpen: true,
    rating: "4.7",
    itemCount: 185,
    badge: "1.5 km radius",
    accentColor: "from-teal-500/20 to-cyan-500/10",
  },
];

export const CATEGORIES = [
  { id: "all", label: "All Items", icon: "LayoutGrid" },
  { id: "produce", label: "Fresh Produce", icon: "Apple" },
  { id: "dairy", label: "Dairy & Bakery", icon: "Milk" },
  { id: "pantry", label: "Snacks & Pantry", icon: "Cookie" },
  { id: "essentials", label: "Daily Essentials", icon: "Sparkles" },
];

export const MOCK_PRODUCTS = [
  {
    id: "p1",
    storeId: "store-2",
    name: "Fresh Crisp Apples",
    category: "produce",
    unit: "1 kg (4–5 pcs)",
    price: 140,
    originalPrice: 160,
    emoji: "🍎",
    inStock: true,
    tag: "Fresh Harvest",
    description: "Crisp, sweet orchard apples sourced daily from regional orchards."
  },
  {
    id: "p2",
    storeId: "store-2",
    name: "Farm Fresh Whole Milk",
    category: "dairy",
    unit: "1 Litre pouch",
    price: 68,
    originalPrice: 72,
    emoji: "🥛",
    inStock: true,
    tag: "Daily Essential",
    description: "Pasteurized homogenized full-cream milk from local dairy farms."
  },
  {
    id: "p3",
    storeId: "store-1",
    name: "Artisan Sourdough Loaf",
    category: "dairy",
    unit: "400g freshly baked",
    price: 85,
    originalPrice: 95,
    emoji: "🍞",
    inStock: true,
    tag: "Baked Today",
    description: "Slow-fermented artisan sourdough bread with a crispy golden crust."
  },
  {
    id: "p4",
    storeId: "store-2",
    name: "Tender Baby Spinach",
    category: "produce",
    unit: "250g bunch",
    price: 35,
    originalPrice: 45,
    emoji: "🥬",
    inStock: true,
    tag: "Hydroponic",
    description: "Washed and handpicked tender spinach leaves ready for cooking or salads."
  },
  {
    id: "p5",
    storeId: "store-3",
    name: "Crunchy Granola & Almonds",
    category: "pantry",
    unit: "250g jar",
    price: 135,
    originalPrice: 155,
    emoji: "🥣",
    inStock: true,
    tag: "Healthy Snack",
    description: "Rolled oats, California almonds, and wildflower honey cluster snack."
  },
  {
    id: "p6",
    storeId: "store-1",
    name: "Organic Ripe Bananas",
    category: "produce",
    unit: "1 dozen (12 pcs)",
    price: 60,
    originalPrice: 70,
    emoji: "🍌",
    inStock: true,
    tag: "Naturally Ripened",
    description: "Naturally ripened Robusta bananas packed with natural potassium."
  },
  {
    id: "p7",
    storeId: "store-3",
    name: "Sparkling Lemon Water",
    category: "essentials",
    unit: "4 x 330ml cans",
    price: 90,
    originalPrice: 110,
    emoji: "🍋",
    inStock: true,
    tag: "Zero Sugar",
    description: "Refreshing sparkling natural spring water with a crisp twist of lemon."
  },
  {
    id: "p8",
    storeId: "store-1",
    name: "Cold-Pressed Mustard Oil",
    category: "pantry",
    unit: "1 Litre bottle",
    price: 175,
    originalPrice: 195,
    emoji: "🫙",
    inStock: true,
    tag: "Traditional Kacchi Ghani",
    description: "Authentic cold-pressed pungent mustard oil for traditional homestyle cooking."
  }
];

export const HOW_IT_WORKS_STEPS = [
  {
    step: "01",
    title: "Discover",
    headline: "Find stores and products around you",
    description: "Explore neighborhood general stores, bakeries, and grocers to discover everyday essentials in real time.",
    pill: "Hyperlocal Radius",
    icon: "Compass"
  },
  {
    step: "02",
    title: "Choose",
    headline: "Browse products and add to cart",
    description: "Compare items across local shops, check transparent pricing, and assemble your neighborhood cart in seconds.",
    pill: "Demo Catalog",
    icon: "ShoppingBag"
  },
  {
    step: "03",
    title: "Order",
    headline: "Direct from the store to your doorstep",
    description: "Simulate placing your order directly with the local merchant for rapid neighborhood dispatch.",
    pill: "Quick Dispatch",
    icon: "Truck"
  }
];

export const BENEFITS = [
  {
    id: "discover-local",
    title: "Discover Local",
    description: "Find products from stores right around your corner that you might not even know carried your favorite items.",
    icon: "MapPin",
    highlight: "Within 2 km"
  },
  {
    id: "support-local",
    title: "Support Local Stores",
    description: "Keep neighborhood commerce thriving by directing orders to local family-owned shops and trusted retailers.",
    icon: "HeartHandshake",
    highlight: "Community First"
  },
  {
    id: "simple-shopping",
    title: "Simple Shopping",
    description: "Browse, choose, and order without complex multi-step forms or bloated delivery super-app clutter.",
    icon: "Zap",
    highlight: "Zero Friction"
  },
  {
    id: "one-convenient-exp",
    title: "One Convenient Experience",
    description: "Bring fragmented nearby grocers, corner shops, and specialty vendors into one cohesive, modern digital storefront.",
    icon: "Layers",
    highlight: "Unified UI"
  }
];
