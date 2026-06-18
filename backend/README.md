# Backend API - Al-Kotni

##  Architecture

### Pattern: MVC + Repository + Service

```
Request → Controller → Service → Repository → Database
                ↓
            Resource → Response (JSON)
```

### Layers

| الطبقة | المسؤولية |
|--------|-----------|
| **Controller** | استقبال Request، استدعاء Service، إرجاع Response |
| **Service** | منطق الأعمال (Business Logic) |
| **Repository** | استعلامات قاعدة البيانات |
| **Model** | تمثيل جداول قاعدة البيانات |
| **Resource** | تنسيق البيانات للمخرجات |
| **Request** | التحقق من صحة المدخلات |
| **Middleware** | معالجة ما قبل الطلب (JWT) |

### Namespaces

```
App\
├── Controllers\
├── Core\
├── Exceptions\
├── Middlewares\
├── Models\
├── Repositories\
├── Requests\
│   └── Cart\
├── Resources\
└── Services\
```

##  تدفق الطلب (Request Flow)

```
1. Client Request
2. Router → Route Matching
3. Middleware → JWT Check
4. Controller → Action
5. Request Validation
6. Service → Business Logic
7. Repository → Database Query
8. Resource → Data Transformation
9. JSON Response
```

##  قاعدة البيانات

### الجداول
- `users` - المستخدمين
- `categories` - التصنيفات
- `products` - المنتجات
- `colors` - الألوان
- `sizes` - المقاسات
- `product_variants` - متغيرات المنتج
- `carts` - السلات
- `cart_items` - عناصر السلة
- `orders` - الطلبات
- `order_items` - عناصر الطلب (Snapshot)
```