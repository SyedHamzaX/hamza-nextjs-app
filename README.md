# Inventory Management System

**Intern:** Syed Hamza Hasan  
A full-stack Inventory Management System built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Prisma ORM**, and **PostgreSQL (Neon)**. It supports full CRUD operations for products and categories, live search and category filtering, stock monitoring, input validation, and persistent database storage.

**Live Production App:** [https://hamza-nextjs-app-silk.vercel.app](https://hamza-nextjs-app-silk.vercel.app)

---

## Technologies Used

- **Framework:** Next.js 16 (App Router, Server Components, Server Actions)
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS v4
- **Icons:** Lucide React
- **Database:** PostgreSQL (hosted on **Neon**)
- **ORM:** Prisma ORM 6 (`@prisma/client`)
- **Deployment:** Vercel

---

## Features and Functionality

- **Dashboard (`/dashboard`)**
  - Live summary cards calculated from PostgreSQL:
    - **Total Products**
    - **Total Categories**
    - **Total Stock Quantity** (aggregated with Prisma `_sum`)
    - **Low Stock Products** (items at or below `5` units)
  - **Recent Products** feed (latest 5 products)
  - **Low Stock Alerts** panel with out-of-stock / low-stock badges
- **Products Management (`/products`)**
  - Full **Add**, **View**, **Edit**, and **Delete** operations backed by PostgreSQL
  - Real-time search across product name, description, and category
  - Filter by category dropdown with quick reset
  - Formatted pricing (`Rs.`) and stock badges (`Low` / `Out`)
  - Modal form with inline validation for required fields, valid prices, and whole-number quantities
- **Categories Management (`/categories`)**
  - Full **Add**, **View**, **Edit (Rename)**, and **Delete** operations
  - Case-insensitive duplicate name protection on both client and server (`mode: "insensitive"`)
  - Shows how many products belong to each category
  - Safe deletion confirmation dialog that warns when assigned products will be cascade-deleted
- **UX & Reliability**
  - Success and error toast notifications
  - Route-level loading skeletons and button loading spinners
  - Accessible confirmation dialogs (`Escape` / backdrop close)
  - Global error boundary (`app/error.tsx`)
  - Responsive layout across desktop and mobile viewports

---

## Screenshots

### Home Page
![Home Page](./docs/screenshots/home.png)

### Dashboard
![Dashboard](./docs/screenshots/dashboard.png)

### Products Management
![Products Page](./docs/screenshots/products.png)

### Categories Management
![Categories Page](./docs/screenshots/categories.png)

### Mobile Dashboard View
![Mobile Dashboard](./docs/screenshots/dashboard-mobile.png)

---

## Database Schema

Defined in `prisma/schema.prisma` using `DATABASE_URL` (pooled) and `DATABASE_URL_UNPOOLED` (direct, for migrations):

- **`Category`** — `id` (PK, cuid), `name` (unique), `createdAt`, `products` (1-to-many relation)
- **`Product`** — `id` (PK, cuid), `name`, `description`, `price` (Float), `quantity` (Int), `categoryId` (FK → `Category.id`, `onDelete: Cascade`), `createdAt`
- **Indexes** on `Product(categoryId)`, `Product(createdAt)`, and `Product(quantity)` for fast filtering and dashboard aggregations.

---

## Project Structure

```text
app/
├── actions/inventory.ts      # Validated Server Actions (CRUD)
├── categories/               # Categories page & loading skeleton
├── dashboard/                # Dashboard layout, page & loading skeleton
├── products/                 # Products page & loading skeleton
├── error.tsx                 # Global error boundary
├── globals.css
├── layout.tsx
└── page.tsx                  # Landing page
components/                   # Reusable UI, forms, tables, dialogs & toasts
lib/
├── constants.ts              # Shared thresholds & PKR currency formatter
├── db.ts                     # PrismaClient singleton
├── inventory-data.ts         # Server-side Prisma queries & aggregations
└── validation.ts             # Shared client/server validation helpers
prisma/
├── migrations/               # PostgreSQL migrations
├── schema.prisma             # Prisma models & indexes
└── seed.mjs                  # Idempotent starter data script
types/inventory.ts            # Shared TypeScript interfaces
vercel.json                   # Build pipeline (generate, migrate, seed, build)
```

---

## Installation & Running Locally

### Prerequisites
- Node.js 18+ and npm
- A PostgreSQL database (e.g., a free [Neon](https://neon.tech) project or local Postgres)

### Setup Steps

1. **Clone the repository and install dependencies:**
   ```bash
   git clone https://github.com/SyedHamzaX/hamza-nextjs-app.git
   cd hamza-nextjs-app
   npm install
   ```

2. **Configure environment variables:**
   Copy `.env.example` to `.env` and fill in your PostgreSQL connection strings:
   ```bash
   cp .env.example .env
   ```
   *(On Windows PowerShell: `Copy-Item .env.example .env`)*

   ```env
   DATABASE_URL="postgresql://user:password@host-pooler.region.aws.neon.tech/neondb?sslmode=require"
   DATABASE_URL_UNPOOLED="postgresql://user:password@host.region.aws.neon.tech/neondb?sslmode=require"
   ```

3. **Apply database migrations:**
   ```bash
   npx prisma migrate deploy
   ```

4. **(Optional) Seed starter data:**
   ```bash
   npm run db:seed
   ```
   Inserts 4 sample categories and 6 sample products only when the database is empty.

5. **Run the development server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Generate Prisma Client and build for production |
| `npm run start` | Start the production server |
| `npm run lint` | Run ESLint checks |
| `npm run db:seed` | Populate sample categories and products (idempotent) |

---

## Security Notes

- `.env` and any local database files are excluded via `.gitignore`.
- Only `.env.example`, `prisma/schema.prisma`, `prisma/migrations/`, and `prisma/seed.mjs` are committed.
- Never commit database credentials, API tokens, or real connection strings.
