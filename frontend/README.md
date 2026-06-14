# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
# Al-Kotni Cotton — Frontend

A complete React e-commerce frontend for Al-Kotni Cotton premium clothing store, built to integrate seamlessly with a PHP REST API backend.

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Copy environment variables
cp .env.example .env.local

# Start development server
npm run dev
```

## 📁 Project Structure

```
src/
├── api/                    # API layer
│   ├── client.ts          # Central HTTP client (fetch wrapper)
│   ├── auth.ts            # Auth API endpoints
│   ├── products.ts        # Product API endpoints
│   ├── cart.ts            # Cart API endpoints
│   ├── orders.ts          # Order API endpoints
│   └── mocks/             # Mock data & handlers
│       ├── data.ts        # Mock data objects
│       └── handlers.ts    # Mock API functions
├── context/               # React Context providers
│   ├── AuthContext.tsx    # Global auth state (user, login, logout)
│   └── CartContext.tsx    # Global cart state (items, add, remove)
├── hooks/                 # Custom React hooks
│   ├── useApi.ts          # Generic data fetching with loading/error
│   └── useProtectedRoute.ts # Route protection for auth pages
├── types/                 # TypeScript interfaces
│   └── index.ts           # All data models (User, Product, Cart, Order, etc.)
├── pages/                 # Route-level components
│   ├── Login.tsx          # Sign in page
│   ├── Register.tsx       # Sign up page (customer/company roles)
│   ├── Products.tsx       # Product listing with filters
│   ├── ProductDetail.tsx  # Single product with variant selector
│   ├── Cart.tsx           # Shopping cart management
│   ├── Checkout.tsx       # 3-step checkout flow
│   ├── Orders.tsx         # Order history
│   └── Profile.tsx        # User profile dashboard
└── components/            # Reusable components
    └── Navbar.tsx         # Global nav with cart badge & auth menu
```

## 🔌 API Integration Guide

### Step 1: Configure Environment

Edit `.env.local`:

```env
VITE_API_BASE_URL=https://your-php-server.com/api/v1
VITE_USE_MOCK=false
```

### Step 2: Expected PHP API Contract

Your PHP backend should follow this response format:

**Success:**
```json
{
  "success": true,
  "data": { ... },
  "message": "optional"
}
```

**Error:**
```json
{
  "success": false,
  "message": "Error description",
  "errors": { "field": ["validation message"] }
}
```

**Auth:** Bearer token in `Authorization` header.

### Step 3: Required Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/auth/login` | POST | Login with email/password |
| `/auth/register` | POST | Create new account |
| `/auth/logout` | POST | Invalidate token |
| `/auth/me` | GET | Get current user |
| `/products` | GET | List products (supports filters) |
| `/products/:id` | GET | Single product with variants |
| `/products/featured` | GET | Featured/sale products |
| `/cart` | GET | Get current cart |
| `/cart/items` | POST | Add item to cart |
| `/cart/items/:id` | PUT | Update item quantity |
| `/cart/items/:id` | DELETE | Remove item from cart |
| `/cart` | DELETE | Clear cart |
| `/orders` | GET | List user orders |
| `/orders/:id` | GET | Single order |
| `/orders` | POST | Create new order |

### Step 4: User Table Schema (per your requirements)

```sql
users:
  - username (required)
  - email (required)
  - password (required, hashed)
  - phone (required)
  - role (enum: 'customer', 'company')
  - address (required only if role = 'company')
  - service (required only if role = 'company')
```

No separate `sessions` table needed — use JWT tokens.

## 🎨 Design System

- **Colors:** Cream `#F5F0E8`, Linen `#E8DFD0`, Golden Wheat `#D4A853`, Dark Espresso `#2C1810`, Sand `#8B7355`
- **Typography:** Cormorant Garamond (headings) + DM Sans (body)
- **Effects:** Glassmorphism, custom scrollbar, smooth transitions

## 📱 Pages Overview

| Page | Features |
|------|----------|
| **Home** | Landing page (integrate your existing design here) |
| **Products** | Category tabs, search, price filter, sort, pagination-ready |
| **Product Detail** | Image gallery, size/color selector, stock indicator, add to cart |
| **Cart** | Quantity update, remove items, price summary, free shipping progress |
| **Checkout** | 3-step flow (shipping → payment → confirm), address validation |
| **Orders** | Status badges, item details, order tracking |
| **Profile** | Account info, company fields (conditional), quick links |
| **Login/Register** | Form validation, role selection, error handling |

## 🔒 Authentication Flow

1. User logs in → Token stored in `localStorage` → Attached to all API requests
2. `AuthContext` auto-checks token on mount → Fetches user profile
3. Protected routes redirect to `/login` if not authenticated
4. 401 responses auto-clear token and redirect to login

## 🧪 Development with Mock Data

Set `VITE_USE_MOCK=true` to develop without a backend:

- 8 products with variants
- Pre-filled cart with 2 items
- 2 sample orders
- Demo login: any email/password works

## 📝 Key Decisions

- **No Redux/Zustand:** React Context is sufficient for this scale
- **fetch over axios:** Native fetch with custom wrapper, zero dependencies
- **TypeScript:** Full type safety across API layer and components
- **Mock-first:** UI development is decoupled from backend readiness