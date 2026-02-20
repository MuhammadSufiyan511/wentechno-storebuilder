# E-Commerce SaaS Backend

Node + Express + MySQL. Multi-tenant: every store-scoped table has `store_id`.

## Setup

1. **MySQL**: Create DB and run schema.
   ```bash
   mysql -u root -p < database/schema.sql
   ```

2. **Env**:
   ```bash
   cp .env.example .env
   # Edit .env: DB_* and JWT_SECRET
   ```

3. **Install & run**:
   ```bash
   npm install
   npm run dev
   ```

Server: `http://localhost:5000`. API base: `http://localhost:5000/api`.

## API Overview

- **Public**: `GET /api/plans`, `GET /api/themes`, `GET /api/store/slug/:slug`, `GET /api/public/store/:slug/products`
- **Auth**: `POST /api/auth/signup`, `POST /api/auth/login`, `GET /api/auth/me` (Bearer)
- **Store owner** (Bearer + store): `/api/store/me`, `/api/products`, `/api/orders`, `/api/customers`, `/api/billing/*`
- **Super Admin**: `/api/super-admin/*` (Bearer with user `role = 'super_admin'` or header `X-Super-Admin-Secret`)

## Super Admin

Create a super admin user in MySQL:

```sql
UPDATE users SET role = 'super_admin' WHERE email = 'your@email.com';
```

Or call super admin routes with header: `X-Super-Admin-Secret: <SUPER_ADMIN_SECRET>`.
