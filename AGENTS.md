# XYZ Shopping Management System - Developer & AI Agent Context

This document provides a comprehensive overview of the architecture, database schema, design decisions, and coding conventions for developers and AI agents working on this codebase.

## Technical Architecture

The application is built on **TanStack Start**, leveraging server functions for secure database operations while maintaining a highly responsive single-page experience.

| Layer | Technology | Purpose |
|---|---|---|
| **Framework** | TanStack Start (React 19) | Server-side rendering, API routes, file-based routing |
| **Database** | Netlify Database (Postgres) | Persistent storage for products, inventory, and sales orders |
| **ORM** | Drizzle ORM (Netlify adapter) | Type-safe database schemas, migrations, and query generation |
| **Styling** | Tailwind CSS v4 | High-fidelity, custom-crafted utilities |
| **Icons** | Lucide React | Visual cues and indicators |

## Directory Structure

```
├── db/
│   ├── index.ts               # Database client initializer with Netlify adapter
│   └── schema.ts              # Drizzle ORM schemas (products, orders)
├── netlify/
│   └── database/
│       └── migrations/        # Automatically generated SQL migrations
├── src/
│   ├── components/
│   │   ├── BuyButton.tsx      # Stripe/Mock checkout modal trigger
│   │   └── Header.tsx         # Sticky navigation with DB status indicator
│   ├── lib/
│   │   ├── db-services.ts     # TanStack server functions for DB actions
│   │   └── stripe.ts          # Stripe checkout API helpers
│   ├── routes/
│   │   ├── checkout/
│   │   │   ├── success.tsx    # Monospace invoice receipt for successful purchases
│   │   │   └── cancel.tsx     # Purchase cancellation fallbacks
│   │   ├── products/
│   │   │   └── $productId.tsx # Product details display, overview, and specifications
│   │   ├── __root.tsx         # Global document layout with responsive navbar
│   │   ├── admin.tsx          # Administrative control deck (metrics, CRUD, order statuses)
│   │   └── index.tsx          # Curated store storefront catalog with search & filters
│   ├── router.tsx             # TanStack Router registration
│   └── styles.css             # Tailwind 4 configuration
├── drizzle.config.ts          # Drizzle CLI and kit deployment parameters
└── package.json               # Package manifests and deployment routines
```

## Database Schema (`db/schema.ts`)

### Products Table
- `id` (serial, primary key): Unique SKU identifier.
- `name` (text, not null): Name of the item.
- `image` (text, not null): URL to product visual.
- `description` (text, not null): Detailed features and description.
- `shortDescription` (text, not null): One-liner preview.
- `price` (integer, not null): Whole USD currency representation.
- `stock` (integer, not null, default 10): Stock depth. Zero values prevent purchasing.
- `category` (text, not null, default 'General'): Catalog taxonomy (e.g. Workspace, Peripherals).

### Orders Table
- `id` (serial, primary key): Customer purchase transaction receipt.
- `productId` (integer): Linked product identifier (on delete cascade).
- `productName` (text, not null): Snapshot of product name.
- `quantity` (integer, not null, default 1): Units bought.
- `totalAmount` (integer, not null): Total invoice value.
- `status` (text, not null, default 'Pending'): Order processing lifecycle (`Pending` -> `Processing` -> `Shipped` -> `Cancelled`).
- `customerEmail` (text, not null): Contact coordinates.
- `customerName` (text, not null): Billing entity.
- `createdAt` (timestamp, default now()): Purchase event time.

## Key Architectural Decisions

1. **Self-Seeding Products**: When fetching products through `getProductsFn`, if the table is empty, the server automatically populates 5 highly detailed placeholder items (keyboards, headsets, displays). This guarantees a pristine, working catalog upon first boot.
2. **Dual Checkout Options**: If `STRIPE_SECRET_KEY` is not present, `BuyButton` switches seamlessly to an embedded "Mock Purchase" modal. This captures customer details, inserts a transaction row, and decrements stock in the database, allowing full end-to-end user-journey testing without external credentials.
3. **Reactive Re-validation**: In the Admin Dashboard (`src/routes/admin.tsx`), upon submitting product modifications, additions, deletions, or changing order statuses, `router.invalidate()` is called. This triggers TanStack Start's loaders to fetch new server state in place without full page reloads.
4. **Tailwind 4 & Monospace Aesthetic**: The frontend style is customized for an industrial/utilitarian aesthetic with off-white/dark grays, thin borders, generous negative space, and monospace sub-elements, giving the system a premium developer-centric feel.
