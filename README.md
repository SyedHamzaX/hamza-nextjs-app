# Inventory Management System

A Next.js inventory app backed by SQLite through Prisma. Products and categories are stored in the database, and the UI reads and updates them with server actions.

## Run locally

```bash
npm install
npx prisma migrate dev --name init
npm run dev
```

Open http://localhost:3000.

Add a category on the Categories page first, then add products on the Products page. You can edit and delete records from both pages. Changes stay in `prisma/dev.db` after a refresh.

## Database

- `prisma/schema.prisma` defines `Category` and `Product`.
- A product has one category; a category can have many products.
- `prisma/migrations/` contains the SQLite migration.
- Server-side reads live in `lib/inventory-data.ts`.
- Mutations live in `app/actions/inventory.ts` and validate input before writing.

The local SQLite database is ignored by Git. Migration files and the Prisma schema are committed; no database files or secrets should be uploaded.
