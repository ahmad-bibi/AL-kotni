
## 🏗️ Architecture

### Pattern: Context API + Custom Hooks

```
Pages → Components → API Layer → Backend
         ↓
      Context (Auth, Cart)
         ↓
      Hooks (useAuth, useCart)
```

### Structure

```
src/
├── api/           # Axios instance + API calls
│   ├── axios.ts   # Base configuration
│   ├── auth.ts    # Authentication
│   ├── cart.ts    # Cart operations
│   ├── orders.ts  # Order operations
│   └── products.ts
├── components/    # Reusable UI
│   ├── ui/        # Shadcn UI components
│   ├── Navbar.tsx
│   ├── Footer.tsx
│   └── ProductFilters.tsx
├── context/       # React Contexts
│   ├── AuthContext.tsx
│   └── CartContext.tsx
├── hooks/         # Custom hooks
│   ├── useAuth.ts
│   └── useProtectedRoute.ts
├── pages/         # App pages
│   ├── Home.tsx
│   ├── Products.tsx
│   ├── ProductDetail.tsx
│   ├── Cart.tsx
│   ├── Checkout.tsx
│   ├── Orders.tsx
│   ├── Login.tsx
│   └── Register.tsx
├── types/         # TypeScript types
│   └── index.ts
├── App.tsx        # Root component
└── main.tsx       # Entry point
```

## 🎨 Design System

- **Primary:** `#2C1810` (بني غامق)
- **Gold:** `#D4A853` (ذهبي)
- **Background:** `#F5F0E8` (بيج فاتح)
- **Text:** `#8B7355` (بني متوسط)
- **Borders:** `#E8DFD0` (بيج غامق)

## 🔐 Authentication Flow

1. User logs in → receives JWT token
2. Token stored in `localStorage`
3. Axios interceptor adds `Authorization: Bearer` header
4. `AuthContext` verifies token via `GET /auth/me`
5. `ProtectedRoute` checks authentication state

## 📦 State Management

- **AuthContext** - User state, token, login/logout
- **CartContext** - Cart items, totals, CRUD operations
- No Redux needed (app complexity is manageable)
```

## ٧. `CONTRIBUTING.md`

```markdown
# Contributing to Al-Kotni

## Getting Started

1. Fork the repository
2. Clone your fork
3. Set up both backend and frontend (see README.md)
4. Create a feature branch: `git checkout -b feature/your-feature`

## Code Style

### PHP
- PSR-4 autoloading
- PSR-12 coding style
- Named parameters for clarity
- Type hints for all methods

### TypeScript
- Interfaces for all data structures
- Functional components with hooks
- Custom hooks for reusable logic
- API layer separated from UI

## Pull Request Process

1. Update documentation if needed
2. Test all affected endpoints
3. Ensure no TypeScript errors
4. Create PR with clear description

## Commit Messages

```
feat: add product filtering by color and size
fix: resolve cart quantity update issue
docs: update API documentation
refactor: simplify checkout service
```

## Testing with Postman

Import `postman/Al-Kotni.postman_collection.json` for all API endpoints.
```
