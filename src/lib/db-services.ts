import { createServerFn } from '@tanstack/react-start'
import { eq, desc } from 'drizzle-orm'
import { db } from '../../db/index.js'
import { products, orders } from '../../db/schema.js'

// Initial seed products
const SEED_PRODUCTS = [
  {
    name: 'Sleek Carbon Mechanical Keyboard',
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=800&q=80',
    description: 'An elegant mechanical keyboard featuring custom tactile brown switches, a durable solid carbon-fiber frame, and hot-swappable sockets. The dual-mode wireless connectivity and customizable white LED backlight make it the perfect addition to any minimalist workspace.',
    shortDescription: 'Tactile mechanical keyboard with carbon-fiber frame.',
    price: 189,
    stock: 15,
    category: 'Peripherals',
  },
  {
    name: 'Acoustic Noise-Cancelling Headphones',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80',
    description: 'High-fidelity audio meets industry-leading active noise cancellation. Enjoy up to 45 hours of rich, immersive sound with soft memory foam earcups and a lightweight, premium headband. Features seamless multipoint Bluetooth pairing and ambient sound modes.',
    shortDescription: 'Premium wireless ANC headphones with 45-hour battery.',
    price: 299,
    stock: 8,
    category: 'Audio',
  },
  {
    name: 'Minimalist Oak Desk Organizer',
    image: 'https://images.unsplash.com/photo-1585776245991-cf89dd7fc73a?auto=format&fit=crop&w=800&q=80',
    description: 'Crafted from sustainable solid white oak, this desk organizer consolidates your daily essentials. Features a built-in wireless charging pad, a magnetic pen holder, and a lined tray for keys, glasses, and loose change. Hand-finished with natural oils.',
    shortDescription: 'Solid oak desk tray with integrated wireless charger.',
    price: 79,
    stock: 25,
    category: 'Workspace',
  },
  {
    name: 'Ultrawide Curved IPS Monitor',
    image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=800&q=80',
    description: 'A stunning 34-inch ultrawide curved monitor designed for creators and professionals. With 99% sRGB color accuracy, 3440 x 1440 resolution, and a smooth 144Hz refresh rate, it provides an expansive, crystal-clear canvas. Includes USB-C power delivery.',
    shortDescription: '34" curved ultrawide creator-grade display.',
    price: 549,
    stock: 5,
    category: 'Displays',
  },
  {
    name: 'Titanium EDC Fountain Pen',
    image: 'https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?auto=format&fit=crop&w=800&q=80',
    description: 'Engineered from aerospace-grade solid titanium, this everyday-carry fountain pen is built to last a lifetime. Balanced perfectly for comfortable writing sessions, it features a premium fine German-made nib and a secure screw-on cap with an integrated pocket clip.',
    shortDescription: 'Aerospace-grade titanium pocket fountain pen.',
    price: 125,
    stock: 30,
    category: 'Workspace',
  },
]

// Seed database helper
async function ensureSeeded() {
  const existing = await db.select().from(products).limit(1)
  if (existing.length === 0) {
    await db.insert(products).values(SEED_PRODUCTS)
  }
}

// -------------------------------------------------------------
// Products API Functions
// -------------------------------------------------------------

export const getProductsFn = createServerFn({ method: 'GET' })
  .handler(async () => {
    try {
      await ensureSeeded()
      return await db.select().from(products).orderBy(desc(products.id))
    } catch (e) {
      console.error('Error fetching products:', e)
      // Fallback in case DB isn't available during build or initial setup
      return []
    }
  })

export const getProductByIdFn = createServerFn({ method: 'GET' })
  .inputValidator((id: number) => id)
  .handler(async ({ data: id }) => {
    await ensureSeeded()
    const [product] = await db.select().from(products).where(eq(products.id, id))
    if (!product) {
      throw new Error(`Product with ID ${id} not found`)
    }
    return product
  })

export const createProductFn = createServerFn({ method: 'POST' })
  .inputValidator((data: {
    name: string
    image: string
    description: string
    shortDescription: string
    price: number
    stock: number
    category: string
  }) => data)
  .handler(async ({ data }) => {
    const [inserted] = await db.insert(products).values(data).returning()
    return inserted
  })

export const updateProductFn = createServerFn({ method: 'POST' })
  .inputValidator((data: {
    id: number
    name: string
    image: string
    description: string
    shortDescription: string
    price: number
    stock: number
    category: string
  }) => data)
  .handler(async ({ data }) => {
    const [updated] = await db
      .update(products)
      .set({
        name: data.name,
        image: data.image,
        description: data.description,
        shortDescription: data.shortDescription,
        price: data.price,
        stock: data.stock,
        category: data.category,
      })
      .where(eq(products.id, data.id))
      .returning()
    return updated
  })

export const deleteProductFn = createServerFn({ method: 'POST' })
  .inputValidator((id: number) => id)
  .handler(async ({ data: id }) => {
    await db.delete(products).where(eq(products.id, id))
    return { success: true }
  })

// -------------------------------------------------------------
// Orders API Functions
// -------------------------------------------------------------

export const getOrdersFn = createServerFn({ method: 'GET' })
  .handler(async () => {
    return await db.select().from(orders).orderBy(desc(orders.id))
  })

export const createOrderFn = createServerFn({ method: 'POST' })
  .inputValidator((data: {
    productId: number
    productName: string
    quantity: number
    totalAmount: number
    customerEmail: string
    customerName: string
  }) => data)
  .handler(async ({ data }) => {
    // Check stock first
    const [product] = await db.select().from(products).where(eq(products.id, data.productId))
    if (product && product.stock >= data.quantity) {
      // Deduct stock
      await db
        .update(products)
        .set({ stock: product.stock - data.quantity })
        .where(eq(products.id, data.productId))
    }

    const [inserted] = await db.insert(orders).values(data).returning()
    return inserted
  })

export const updateOrderStatusFn = createServerFn({ method: 'POST' })
  .inputValidator((data: { id: number; status: string }) => data)
  .handler(async ({ data }) => {
    const [updated] = await db
      .update(orders)
      .set({ status: data.status })
      .where(eq(orders.id, data.id))
      .returning()
    return updated
  })
