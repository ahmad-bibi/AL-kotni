# API Integration Guide — PHP Backend Connection

This document details exactly how to connect your PHP REST API to this React frontend.

## 1. Environment Setup

Create `.env.local` in project root:

```env
VITE_API_BASE_URL=http://localhost:8000/api/v1
VITE_USE_MOCK=false
```

**Important:** Vite requires `VITE_` prefix for env vars exposed to client code.

## 2. Response Format Contract

Your PHP API must wrap ALL responses in this envelope:

### Success Response (200 OK)
```json
{
  "success": true,
  "data": {
    "id": 1,
    "name": "Classic Cotton Shirt",
    "price": 45.00
  },
  "message": "Product retrieved successfully"
}
```

### Error Response (4xx/5xx)
```json
{
  "success": false,
  "message": "Validation failed",
  "errors": {
    "email": ["The email field is required."],
    "password": ["The password must be at least 6 characters."]
  }
}
```

### Paginated List Response
```json
{
  "success": true,
  "data": [
    { "id": 1, "name": "..." },
    { "id": 2, "name": "..." }
  ],
  "meta": {
    "current_page": 1,
    "per_page": 12,
    "total": 45,
    "last_page": 4
  }
}
```

## 3. Authentication

### JWT Token Flow
1. Client sends `POST /auth/login` with `{ email, password }`
2. Server validates and returns `{ token: "jwt_string", user: {...} }`
3. Frontend stores token in `localStorage` as `alkotni_auth_token`
4. Every subsequent request includes header: `Authorization: Bearer <token>`
5. Server validates token on every protected endpoint
6. On 401/403, frontend clears token and redirects to login

### PHP Implementation Example
```php
// Login endpoint
public function login(Request $request) {
    $validated = $request->validate([
        'email' => 'required|email',
        'password' => 'required'
    ]);

    $user = User::where('email', $validated['email'])->first();

    if (!$user || !password_verify($validated['password'], $user->password)) {
        return response()->json([
            'success' => false,
            'message' => 'Invalid credentials'
        ], 401);
    }

    $token = generate_jwt($user); // Your JWT implementation

    return response()->json([
        'success' => true,
        'data' => [
            'user' => $user,
            'token' => $token
        ]
    ]);
}
```

## 4. Required Database Tables

### users (matches your specification)
```sql
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    phone VARCHAR(50) NOT NULL,
    role ENUM('customer', 'company') NOT NULL DEFAULT 'customer',
    address TEXT,              -- ONLY required when role = 'company'
    service VARCHAR(255),    -- ONLY required when role = 'company'
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

### products
```sql
CREATE TABLE products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    price DECIMAL(10,2) NOT NULL,
    original_price DECIMAL(10,2),  -- For sale items
    images JSON,  -- Array of image URLs
    category_id INT,
    status ENUM('active', 'inactive', 'out_of_stock') DEFAULT 'active',
    rating DECIMAL(2,1) DEFAULT 5.0,
    review_count INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (category_id) REFERENCES categories(id)
);
```

### product_variants
```sql
CREATE TABLE product_variants (
    id INT AUTO_INCREMENT PRIMARY KEY,
    product_id INT NOT NULL,
    size VARCHAR(50) NOT NULL,
    color VARCHAR(50) NOT NULL,
    stock_quantity INT NOT NULL DEFAULT 0,
    sku VARCHAR(100) NOT NULL UNIQUE,
    price_adjustment DECIMAL(10,2) DEFAULT 0.00,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
);
```

### cart_items (or use session/cookie based cart)
```sql
CREATE TABLE cart_items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    variant_id INT NOT NULL,
    quantity INT NOT NULL DEFAULT 1,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (variant_id) REFERENCES product_variants(id) ON DELETE CASCADE,
    UNIQUE KEY unique_cart_item (user_id, variant_id)
);
```

### orders
```sql
CREATE TABLE orders (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    total DECIMAL(10,2) NOT NULL,
    status ENUM('pending', 'processing', 'shipped', 'delivered', 'cancelled') DEFAULT 'pending',
    shipping_address TEXT NOT NULL,
    payment_method VARCHAR(50) NOT NULL,
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id)
);
```

### order_items
```sql
CREATE TABLE order_items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    order_id INT NOT NULL,
    product_id INT NOT NULL,
    product_name VARCHAR(255) NOT NULL,
    variant_details VARCHAR(255) NOT NULL,  -- "Size: M, Color: Cream"
    quantity INT NOT NULL,
    unit_price DECIMAL(10,2) NOT NULL,
    total DECIMAL(10,2) NOT NULL,
    FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE
);
```

## 5. Endpoint Specifications

### Auth Endpoints

| Endpoint | Method | Body | Response |
|----------|--------|------|----------|
| `/auth/login` | POST | `{ email, password }` | `{ user, token }` |
| `/auth/register` | POST | `{ username, email, password, password_confirmation, phone, role, address?, service? }` | `{ user, token }` |
| `/auth/logout` | POST | — | `{ message }` |
| `/auth/me` | GET | — | `{ user }` |

### Product Endpoints

| Endpoint | Method | Query Params | Response |
|----------|--------|-------------|----------|
| `/products` | GET | `?category=men&size=M&min_price=10&max_price=100&sort=price_asc&page=1&per_page=12&search=shirt` | Paginated products |
| `/products/:id` | GET | — | Product + variants array |
| `/products/featured` | GET | — | Array of featured products |

### Cart Endpoints

| Endpoint | Method | Body | Response |
|----------|--------|------|----------|
| `/cart` | GET | — | `{ items[], total, item_count }` |
| `/cart/items` | POST | `{ variant_id, quantity }` | Updated cart |
| `/cart/items/:id` | PUT | `{ quantity }` | Updated cart |
| `/cart/items/:id` | DELETE | — | Updated cart |
| `/cart` | DELETE | — | Empty cart |

### Order Endpoints

| Endpoint | Method | Body | Response |
|----------|--------|------|----------|
| `/orders` | GET | — | Array of orders |
| `/orders/:id` | GET | — | Single order |
| `/orders` | POST | `{ shipping_address, payment_method, notes? }` | New order |

## 6. CORS Configuration (PHP)

Your PHP API must allow cross-origin requests from the React dev server:

```php
// Add to your API entry point or middleware
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization, Accept");
header("Access-Control-Allow-Credentials: true");

// Handle preflight OPTIONS requests
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}
```

## 7. Switching from Mock to Real API

1. Start your PHP server (e.g., `php -S localhost:8000`)
2. Update `.env.local`:
   ```env
   VITE_API_BASE_URL=http://localhost:8000/api/v1
   VITE_USE_MOCK=false
   ```
3. Restart Vite dev server: `npm run dev`
4. **No code changes needed anywhere else.**

The `USE_MOCK` flag in `src/api/client.ts` automatically routes all calls through mock handlers when `true`, and through `fetch` to your real API when `false`.

## 8. Testing the Integration

1. Register a new account at `/register`
2. Verify the user appears in your `users` table
3. Browse products at `/products`
4. Add items to cart
5. Proceed to checkout
6. Verify order appears in `orders` table
7. Check `/orders` page to see order history

## 9. Common Issues & Solutions

| Issue | Solution |
|-------|----------|
| CORS errors | Check PHP CORS headers, ensure `Access-Control-Allow-Origin` matches your frontend URL |
| 401 on every request | Token not being sent — check `localStorage` has `alkotni_auth_token` |
| Images not loading | Ensure image URLs in database are absolute or properly served |
| Cart not persisting | If using session-based cart, ensure cookies are sent with `credentials: 'include'` |
| Validation errors not showing | Ensure PHP returns `errors` object in error response matching field names |