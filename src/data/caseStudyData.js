export const LIVE_STORE_URL = 'https://ovo-luxora.vercel.app';
export const SHOPIFY_STORE_DOMAIN = 'luxora-u2xpo8ar.myshopify.com';

export const METRICS = [
  { value: '09', label: 'Storefront Pages' },
  { value: '81', label: 'Live Shopify Variants' },
  { value: '02', label: 'Shopify Modes (Headless + Liquid)' },
  { value: '100%', label: 'Server-Side Token Security' },
];

export const ARCHITECTURE_NODES = [
  {
    id: 'frontend',
    step: '01',
    title: 'React + Vite SPA',
    subtitle: 'Vercel Edge CDN',
    summary:
      'Delivers instant client-side routing, editorial animations, Quick View modals, and responsive 2–4 column grids in an Obsidian Black & Champagne Gold design system.',
    highlights: [
      'Zero heavy UI framework bloat — pure CSS3 custom properties',
      'Persistent Wishlist & Shopify Cart ID via localStorage',
      'Optimized lazy-loaded 3:4 luxury fashion photography',
    ],
    snippetTitle: 'src/services/catalogService.js',
    snippet: `const data = await storefrontRequest(GET_PRODUCTS_QUERY, {
  first: 40,
  sortKey: 'BEST_SELLING',
  reverse: false,
});
return { products: normalizeProducts(data), mode: 'shopify' };`,
  },
  {
    id: 'proxy',
    step: '02',
    title: 'Vercel Serverless Proxy',
    subtitle: '/api/shopify.js',
    summary:
      'Intercepts all GraphQL requests from the browser and injects SHOPIFY_STOREFRONT_ACCESS_TOKEN server-side so credentials are never exposed in client bundles.',
    highlights: [
      'Environment variables isolated in Vercel Project Settings',
      'Validates POST GraphQL payloads & handles 503 fallback cleanly',
      'Zero CORS or token-leakage risks in production',
    ],
    snippetTitle: 'api/shopify.js',
    snippet: `const endpoint = \`https://\${cleanDomain}/api/2025-01/graphql.json\`;
const shopifyRes = await fetch(endpoint, {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'X-Shopify-Storefront-Access-Token': process.env.SHOPIFY_STOREFRONT_ACCESS_TOKEN,
  },
  body: JSON.stringify({ query, variables }),
});`,
  },
  {
    id: 'graphql',
    step: '03',
    title: 'Shopify Storefront API',
    subtitle: 'GraphQL 2025-01',
    summary:
      'Fetches real-time products, Smart Collections (women, men, accessories), variant availability, and executes Cart API mutations.',
    highlights: [
      'Queries: products, collection(handle), product(handle), cart',
      'Mutations: cartCreate, cartLinesAdd, cartLinesUpdate, cartLinesRemove',
      'Real-time inventory sync with Shopify Admin',
    ],
    snippetTitle: 'src/lib/shopify/queries.js',
    snippet: `mutation CartLinesAdd($cartId: ID!, $lines: [CartLineInput!]!) {
  cartLinesAdd(cartId: $cartId, lines: $lines) {
    cart { id checkoutUrl totalQuantity cost { subtotalAmount { amount currencyCode } } }
    userErrors { field message }
  }
}`,
  },
  {
    id: 'checkout',
    step: '04',
    title: 'Shopify Hosted Checkout',
    subtitle: 'luxora-u2xpo8ar.myshopify.com',
    summary:
      'Redirects shoppers directly to Shopify’s encrypted, PCI-compliant hosted checkout via the live cart.checkoutUrl returned by the Cart API.',
    highlights: [
      'No fake payment forms — 100% genuine Shopify checkout',
      'Automatic order creation & inventory deduction in Shopify Admin',
      'Supports multi-currency & UAE/international shipping rules',
    ],
    snippetTitle: 'src/components/CartDrawer.jsx',
    snippet: `const handleCheckout = () => {
  if (cart.checkoutUrl) {
    window.location.href = cart.checkoutUrl;
  }
};`,
  },
];

export const SHOWCASE_TABS = [
  {
    id: 'home',
    label: 'Editorial Home',
    route: '/',
    image: '/images/hero-editorial.jpg',
    title: 'Obsidian Black & Champagne Gold Maison',
    description:
      'Editorial hero campaign paired with Cormorant Garamond italic typography, continuous material marquee, Women’s & Men’s lookbook tiles, and an interactive Material Provenance chapter.',
    tags: ['Ken Burns Hero', 'Material Tabs', 'Privilege Banner'],
  },
  {
    id: 'shop',
    label: 'Shop & Filtering',
    route: '/shop',
    image: '/images/women-collection.jpg',
    title: 'Dynamic Catalog, Search & Quick View',
    description:
      'Live keyword search, category tabs (Outerwear, Tailoring, Knitwear, Watches), collection pills, and price/popularity sorting — plus a hover Quick View modal with instant variant selection.',
    tags: ['Live Search', 'Variant Matrix', 'Quick View Modal'],
  },
  {
    id: 'watches',
    label: 'Watches & Horology',
    route: '/collections/accessories',
    image: '/images/product-watch.jpg',
    title: 'Swiss Horology & Italian Leather Goods',
    description:
      'Dedicated collection route powered by Shopify Smart Collections, showcasing the Obsidian & Champagne Gold Automatic Watch and Architectural Calfskin Tote.',
    tags: ['Smart Collections', '3:4 Studio Cards', 'Wishlist Sync'],
  },
  {
    id: 'atelier',
    label: 'Atelier & Craft',
    route: '/about',
    image: '/images/about-atelier.jpg',
    title: 'Dubai Design District & European Mills',
    description:
      'Brand storytelling highlighting Biella virgin wool, Como mulberry silk, and Grade-A cashmere, paired with a compact Dubai Client Concierge appointment form.',
    tags: ['Brand Storytelling', 'Concierge Form', 'Mobile Drawer'],
  },
];

export const TECH_STACK = [
  {
    name: 'React + Vite',
    role: 'Frontend SPA',
    why: 'Fast client-side routing, modular reusable components, and sub-3s production builds.',
  },
  {
    name: 'Shopify Storefront API',
    role: 'GraphQL Backend',
    why: 'Live product/collection queries, variant resolution, Cart API mutations, and hosted checkout.',
  },
  {
    name: 'Shopify Liquid (OS 2.0)',
    role: 'Native Theme Layer',
    why: 'Custom sections, snippets, and JSON templates packaged as a ready-to-publish Shopify theme.',
  },
  {
    name: 'Vercel Serverless',
    role: 'API Security & Edge CDN',
    why: 'Protects Storefront API credentials server-side via /api/shopify.js with global CDN delivery.',
  },
  {
    name: 'HTML5 & CSS3 Tokens',
    role: 'Luxury Design System',
    why: 'Bespoke Black & Champagne Gold palette, responsive grids, and smooth animations with zero CSS bloat.',
  },
  {
    name: 'Git & GitHub',
    role: 'Version Control & CI/CD',
    why: 'Clean commit history, automated Vercel deployments on push, and Shopify theme portability.',
  },
];

export const ROADMAP_ITEMS = [
  {
    step: '01',
    title: 'Customer Accounts & Authentication',
    desc: 'Integrate Shopify Customer Account API for sign-in, order history, saved UAE addresses, and cross-device wishlist sync.',
  },
  {
    step: '02',
    title: 'Dynamic Merchandising via Metafields',
    desc: 'Manage seasonal banners, lookbook copy, and privilege offers directly from Shopify Admin Metaobjects without code deploys.',
  },
  {
    step: '03',
    title: 'Lottie JSON Micro-Animations',
    desc: 'Add lightweight Lottie JSON animations for empty cart, order confirmation, and concierge form success states.',
  },
  {
    step: '04',
    title: 'Arabic (RTL) & Multi-Currency',
    desc: 'Full English/Arabic RTL toggle and Shopify Markets support for AED, SAR, USD, and EUR.',
  },
];
