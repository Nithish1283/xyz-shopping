# XYZ Shopping Management System

A premium, high-fidelity e-commerce storefront and admin dashboard designed for modern workspace accessories, peripherals, and everyday-carry essentials. Built with TanStack Start, React 19, Tailwind CSS 4, and powered by Netlify Database (managed Postgres) with Drizzle ORM.

## Key Features

- **Dynamic Curated Storefront**: Browse premium, high-quality products. Filter items by categories (Audio, Peripherals, Workspace, Displays) and perform instant client-side keyword search.
- **Stock-Level Orchestration**: Real-time inventory status display (e.g., In Stock, Low Stock Alerts, Sold Out) and automatic stock deduction upon purchase.
- **All-in-One System Dashboard**: A complete administrative cockpit featuring:
  - **Overview / Metrics**: Real-time sales statistics (Gross Revenue, Total Orders, Active SKUs, Low Stock alerts list, and recent order transactions).
  - **Inventory Management**: Complete CRUD operations for products (View details, Add new items, Edit details, and Delete products).
  - **Sales Tracker**: Monitor and change status (Pending, Processing, Shipped, Cancelled) of customer orders.
- **Hybrid Checkout System**: Features Stripe Checkout integration alongside an elegant, fully interactive mock checkout flow for immediate out-of-the-box utility without API key configuration.

## Technologies Used

- **Framework**: TanStack Start (React 19, Vite 7)
- **Database & ORM**: Netlify Database (managed Postgres) with Drizzle ORM
- **Styling**: Tailwind CSS v4
- **Icons**: Lucide React
- **Hosting**: Netlify Serverless Functions & Edge Network

## Getting Started

### Prerequisites

- Node.js (v22 or higher)
- Netlify CLI (installed globally: `npm install -g netlify-cli`)

### Setup and Running Locally

1. Clone the repository and install dependencies:
   ```bash
   npm install
   ```

2. Run the development server with local database emulation:
   ```bash
   netlify dev
   ```

3. Open your browser and navigate to `http://localhost:3000`.

### Generating Migrations

If you make any changes to the database schema in `db/schema.ts`, run the following command to generate a new migration file:
```bash
npx drizzle-kit generate
```
The Netlify platform will automatically apply the migration when building and deploying your branch.
