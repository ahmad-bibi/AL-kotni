#  Al-Kotni

---

## ١. `README.md` (الملف الرئيسي)

```markdown
#  Al-Kotni - متجر ألبسة إلكتروني

منصة تجارة إلكترونية لبيع الملابس القطنية، مبنية بتقنية **PHP MVC** للـ Backend و **React + TypeScript** للـ Frontend.

##  المميزات

 نظام مصادقة JWT كامل (تسجيل، دخول، خروج)
 سلة تسوق مع إدارة كمية ومخزون
 نظام طلبات مع COD (الدفع عند الاستلام)
 فلاتر بحث متقدمة (تصنيف، لون، مقاس)
 تصميم متجاوب (Responsive)
 حماية كاملة للمسارات

## 🛠️ التقنيات المستخدمة

### Backend
- PHP 8.2+
- MySQL / MariaDB
- JWT Authentication
- MVC Architecture
- PDO Database Layer
- Composer

### Frontend
- React 18+
- TypeScript
- Vite
- Tailwind CSS
- Axios
- React Router v6
- Lucide Icons

##  هيكل المشروع

```
Al-Kotni/
├── backend/                    # PHP Backend API
│   ├── app/
│   │   ├── Controllers/       # المتحكمات
│   │   ├── Core/              # الكلاسات الأساسية
│   │   ├── Exceptions/        # استثناءات مخصصة
│   │   ├── Middlewares/       # الوسائط (JWT)
│   │   ├── Models/            # النماذج
│   │   ├── Repositories/      # طبقة البيانات
│   │   ├── Requests/          # التحقق من المدخلات
│   │   ├── Resources/         # تنسيق المخرجات
│   │   └── Services/          # منطق الأعمال
│   ├── config/                # إعدادات
│   ├── db/                    # مخطط قاعدة البيانات
│   ├── public/                # نقطة الدخول
│   └── routes/                # تعريف المسارات
├── frontend/                   # React Frontend
│   ├── src/
│   │   ├── api/               # طبقة الاتصال بالـ API
│   │   ├── components/        # مكونات قابلة لإعادة الاستخدام
│   │   ├── context/           # سياقات React (Auth, Cart)
│   │   ├── hooks/             # خطافات مخصصة
│   │   ├── pages/             # صفحات التطبيق
│   │   └── types/             # تعريفات TypeScript
│   └── public/                # أصول ثابتة
└── .gitignore
```

##  تشغيل المشروع

### المتطلبات
- PHP 8.2+
- Composer
- Node.js 18+
- MySQL / MariaDB
- XAMPP (أو أي سيرفر PHP)

#### 1. إعداد Backend

```bash
# استنساخ المشروع
git clone https://github.com/username/al-kotni.git
cd al-kotni/backend

# تثبيت الاعتماديات
composer install

# نسخ ملف البيئة
cp .env.example .env

# تعديل الإعدادات في .env
DB_HOST=127.0.0.1
DB_DATABASE=clothes_store
DB_USERNAME=root
DB_PASSWORD=

JWT_SECRET=your-secret-key-min-32-characters
```

### 2. إعداد قاعدة البيانات

استورد ملف `db/clothes_store.sql` في phpMyAdmin أو شغّل:

```bash
mysql -u root -p < db/clothes_store.sql
```

### 3. إعداد Frontend

```bash
cd ../frontend

# تثبيت الاعتماديات
npm install

# نسخ ملف البيئة
cp .env.example .env

# تعديل VITE_API_URL
VITE_API_URL=http://localhost/store/backend/public/api


### 4. تشغيل التطبيق

**Backend:**
شغّل XAMPP (Apache + MySQL) وتأكد أن المجلد يشير إلى `backend/public`.

**Frontend:**
```bash
npm run dev
```

يفتح على `http://localhost:5173`

## 📡 نقاط API الرئيسية

### 🔐 المصادقة
| الطريقة | المسار | الوصف |
|--------|--------|--------|
| POST | `/api/auth/register` | تسجيل حساب جديد |
| POST | `/api/auth/login` | تسجيل الدخول |
| GET | `/api/auth/me` | بيانات المستخدم الحالي |

### 🛒 السلة
| الطريقة | المسار | الوصف |
|--------|--------|--------|
| GET | `/api/cart` | عرض السلة |
| POST | `/api/cart/items` | إضافة عنصر |
| PUT | `/api/cart/items/{id}` | تحديث كمية |
| DELETE | `/api/cart/items/{id}` | حذف عنصر |

###  الطلبات
| الطريقة | المسار | الوصف |
|--------|--------|--------|
| POST | `/api/checkout` | إنشاء طلب |
| GET | `/api/orders` | قائمة الطلبات |
| GET | `/api/orders/{id}` | تفاصيل طلب |

###  المنتجات
| الطريقة | المسار | الوصف |
|--------|--------|--------|
| GET | `/api/products` | قائمة المنتجات |
| GET | `/api/products/{id}` | تفاصيل منتج |

##  الأمان

- جميع المسارات المحمية تستخدم JWT Middleware
- التحقق من ملكية الموارد (سلة، طلبات)
- حماية من SQL Injection عبر PDO Prepared Statements
- تحقق من المدخلات عبر Request Classes
- معالجة استثناءات مخصصة


---

## ٢. `backend/.env.example`

```env
APP_ENV=development
APP_URL=http://localhost

DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=clothes_store
DB_USERNAME=root
DB_PASSWORD=

JWT_SECRET=your-256-bit-secret-change-this
JWT_EXPIRY=3600
```

---

## ٣. `frontend/.env.example`

```env
VITE_API_URL=http://localhost/store/backend/public/api
```