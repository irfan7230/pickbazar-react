# 🛒 PickBazar — Modern Grocery eCommerce App

A production-ready, pixel-perfect PickBazar-inspired grocery ecommerce frontend built with Vite + React + TypeScript + Pure CSS.

![PickBazar Preview](./React%20Sample%20Image%203.jpg)

---

## 🚀 Tech Stack

| Technology | Usage |
|---|---|
| **Vite 6** | Build tool & dev server |
| **React 19** | UI framework |
| **TypeScript** | Type safety |
| **Pure CSS** | Styling (no Tailwind/Bootstrap) |
| **React Router DOM v7** | Client-side routing |
| **Context API + useReducer** | Cart state management |
| **DummyJSON API** | Mock product data |

---

## 📁 Project Structure

```
src/
├── assets/              # Static assets
├── components/
│   ├── CartDrawer/      # Slide-in cart panel
│   ├── CartItem/        # Individual cart item
│   ├── FloatingCart/    # Fixed cart widget (matches screenshot)
│   ├── Navbar/          # Top navigation bar
│   ├── ProductCard/     # Product grid card
│   ├── ProductGrid/     # Responsive product grid
│   ├── ProductModal/    # Product detail modal
│   ├── QuantityController/ # +/- quantity stepper
│   ├── Sidebar/         # Category navigation sidebar
│   └── SkeletonCard/    # Loading placeholder
├── context/
│   └── CartContext.tsx  # Global cart state with localStorage
├── hooks/
│   └── useProducts.ts   # Products data hook with pagination
├── layouts/
│   └── MainLayout.tsx   # Page layout wrapper
├── pages/
│   ├── HomePage.tsx     # Main product listing page
│   ├── CheckoutPage.tsx # Order form + summary
│   └── NotFoundPage.tsx # 404 page
├── routes/
│   └── AppRouter.tsx    # React Router with lazy loading
├── services/
│   └── api.ts           # DummyJSON API integration
├── styles/
│   ├── variables.css    # CSS design tokens
│   └── global.css       # Reset + global styles
└── types/
    └── index.ts         # TypeScript interfaces
```

---

## 🎨 Design System

### Color Palette
| Token | Value | Usage |
|---|---|---|
| `--color-primary` | `#009E7F` | Main teal color |
| `--color-primary-dark` | `#007F65` | Hover states |
| `--color-accent` | `#F3AE13` | Discount badges |
| `--color-text-primary` | `#1A1A2E` | Body text |
| `--color-text-secondary` | `#6B7280` | Muted text |

### Typography
- Font: **Inter** (Google Fonts)
- Scale: 11px → 28px with 8 defined sizes

---

## 🛍️ Features

### Home Page
- ✅ Hero banner with animated elements
- ✅ Responsive 4-column product grid
- ✅ Category sidebar with expand/collapse
- ✅ URL-driven category filtering
- ✅ Product search with query params
- ✅ Filter chips showing active filters
- ✅ Animated skeleton loading cards
- ✅ Load More pagination

### Product Cards
- ✅ Product image with lazy loading
- ✅ Discount percentage badge (amber)
- ✅ Crossed-out original price
- ✅ Teal "Cart" add button
- ✅ Animated quantity stepper when in cart
- ✅ Hover lift animation

### Product Modal
- ✅ Image gallery with thumbnails
- ✅ Star rating display
- ✅ Stock status indicator
- ✅ Quantity controller
- ✅ Category + brand metadata
- ✅ Keyboard (Escape) close support

### Cart
- ✅ Slide-in CartDrawer (right side)
- ✅ FloatingCart widget (matches screenshot)
- ✅ Add / remove / update quantity
- ✅ Auto-calculated totals
- ✅ localStorage persistence
- ✅ Animated badge count

### Checkout
- ✅ Contact + address form
- ✅ Payment method selector (card/PayPal/COD)
- ✅ Sticky order summary
- ✅ Tax calculation (8%)
- ✅ Free delivery display
- ✅ Order success screen

---

## ⚡ Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev
# → http://localhost:5173

# Build for production
npm run build

# Preview production build
npm run preview
```

---

## 📱 Responsive Breakpoints

| Breakpoint | Layout |
|---|---|
| `> 1280px` | 4-column grid, full sidebar |
| `1024px - 1280px` | 3-column grid, compact sidebar |
| `768px - 1024px` | 2-column grid, compact sidebar |
| `< 768px` | 2-column grid, hamburger menu, slide sidebar |
| `< 480px` | 2-column grid, full-width floating cart |

---

## 🔌 API Integration

Powered by **[DummyJSON](https://dummyjson.com)**:

```
GET /products?limit=12&skip=0       → Product listing
GET /products/search?q=apple        → Search
GET /products/category/{slug}       → Category filter
GET /products/{id}                  → Single product
```

---

## 📦 Key Design Decisions

1. **CSS Custom Properties** — All design tokens live in `variables.css` for easy theming
2. **Context API + useReducer** — Predictable cart state updates; no extra libraries
3. **Lazy loading routes** — Each page is code-split for better performance
4. **Shimmer skeletons** — Match the exact card layout to prevent layout shift
5. **URL-driven state** — Category and search filters live in URL params (shareable links)
6. **Accessibility** — ARIA labels, role attributes, keyboard navigation, live regions

---

## 🎯 Screenshot Reference

The UI closely matches the **PickBazar** reference screenshot:
- ✅ Teal navbar with category pill, nav links, Join + Become a Seller buttons
- ✅ Left sidebar with 10 categories + icons + chevrons
- ✅ 4-column product grid with white cards and soft shadows
- ✅ Amber discount badges on product cards
- ✅ Crossed-out original prices + teal current price
- ✅ Teal "Cart" button → animates to quantity stepper on add
- ✅ Fixed bottom-right floating cart widget with item count + total
