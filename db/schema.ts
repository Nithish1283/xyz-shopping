import { pgTable, serial, text, timestamp, integer } from 'drizzle-orm/pg-core'

export const products = pgTable('products', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  image: text('image').notNull(),
  description: text('description').notNull(),
  shortDescription: text('short_description').notNull(),
  price: integer('price').notNull(), // in whole dollars to match template
  stock: integer('stock').notNull().default(10),
  category: text('category').notNull().default('General'),
  createdAt: timestamp('created_at').defaultNow(),
})

export const orders = pgTable('orders', {
  id: serial('id').primaryKey(),
  productId: integer('product_id').references(() => products.id, { onDelete: 'cascade' }),
  productName: text('product_name').notNull(),
  quantity: integer('quantity').notNull().default(1),
  totalAmount: integer('total_amount').notNull(), // in whole dollars
  status: text('status').notNull().default('Pending'), // 'Pending', 'Processing', 'Shipped', 'Cancelled'
  customerEmail: text('customer_email').notNull(),
  customerName: text('customer_name').notNull(),
  createdAt: timestamp('created_at').defaultNow(),
})
