# Inventory Management System

A Next.js inventory app backed by SQLite through Prisma. Products and categories are stored in the database, and the UI reads and updates them with server actions.

## Run locally

```bash
npm install
cp .env.example .env
npx prisma migrate dev
npm run db:seed
npm run dev
```

Open http://localhost:3000.

Add categories on the Categories page, then add, edit, search, and delete products on the Products page. Changes persist in `prisma/dev.db` across page refreshes.

## Database

- `prisma/schema.prisma` defines `Category` and `Product` using `DATABASE_URL`.
- A product belongs to one category; a category can have many products (`onDelete: Cascade`).
- `Product` is indexed on `categoryId`, `createdAt`, and `quantity` for faster filtering and dashboard counts.
- `prisma/migrations/` contains the SQLite migrations.
- `prisma/seed.mjs` is idempotent and populates starter categories and products when the database is empty.
- Server-side reads live in `lib/inventory-data.ts`.
- Shared constants and validation rules live in `lib/constants.ts` and `lib/validation.ts`.
- Mutations live in `app/actions/inventory.ts` and validate input before writing.

The local SQLite database (`prisma/dev.db`) and `.env` are ignored by Git. Only `.env.example`, migration files, the seed script, and the Prisma schema are committed.
