import { Link, createFileRoute } from '@tanstack/react-router'
import { getProductByIdFn } from '../../lib/db-services.js'
import { BuyButton } from '@/components/BuyButton.js'
import { ArrowLeft, Tag, ShieldCheck, Truck, RefreshCw } from 'lucide-react'

export const Route = createFileRoute('/products/$productId')({
  component: RouteComponent,
  loader: async ({ params }) => {
    const product = await getProductByIdFn({ data: +params.productId })
    if (!product) {
      throw new Error('Product not found')
    }
    return product
  },
})

function RouteComponent() {
  const product = Route.useLoaderData()
  const isOutOfStock = product.stock <= 0
  const isLowStock = product.stock > 0 && product.stock <= 5

  return (
    <div className="mx-auto max-w-7xl px-6 py-12">
      {/* Back Link */}
      <Link
        to="/"
        className="inline-flex items-center gap-2 font-mono text-xs font-bold tracking-wider text-zinc-500 hover:text-zinc-900 dark:hover:text-white transition-all uppercase mb-8"
      >
        <ArrowLeft size={14} />
        BACK TO STOREFRONT
      </Link>

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
        {/* Product Image Panel */}
        <div className="lg:col-span-7">
          <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950/40">
            <img
              src={product.image}
              alt={product.name}
              className="w-full aspect-[4/3] object-cover"
            />
          </div>
        </div>

        {/* Product Info Panel */}
        <div className="lg:col-span-5 flex flex-col justify-between">
          <div className="space-y-6">
            {/* Category and Stock Indicator */}
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center gap-1 rounded bg-zinc-100 px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-zinc-600 dark:bg-zinc-900 dark:text-zinc-400">
                <Tag size={10} />
                {product.category}
              </span>

              {isOutOfStock ? (
                <span className="inline-flex items-center gap-1 rounded bg-red-50 px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-red-600 dark:bg-red-950/30 dark:text-red-400">
                  SOLD OUT
                </span>
              ) : isLowStock ? (
                <span className="inline-flex items-center gap-1 rounded bg-amber-50 px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-amber-600 dark:bg-amber-950/30 dark:text-amber-400 animate-pulse">
                  LOW STOCK: ONLY {product.stock} LEFT
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 rounded bg-emerald-50 px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-emerald-600 dark:bg-emerald-950/30 dark:text-emerald-400">
                  {product.stock} IN STOCK
                </span>
              )}
            </div>

            <div>
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-white">
                {product.name}
              </h1>
              <p className="mt-2 text-sm text-zinc-400 font-mono">
                PRODUCT REF: #{product.id.toString().padStart(4, '0')}
              </p>
            </div>

            <div className="border-t border-zinc-200 dark:border-zinc-800 pt-6">
              <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-zinc-400 mb-2">
                OVERVIEW
              </h3>
              <p className="text-zinc-600 dark:text-zinc-300 text-sm leading-relaxed">
                {product.description}
              </p>
            </div>
          </div>

          <div className="mt-8 space-y-6 border-t border-zinc-200 dark:border-zinc-800 pt-6">
            <div className="flex items-center justify-between">
              <div className="flex flex-col">
                <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-zinc-400">
                  PRICE (USD)
                </span>
                <span className="font-mono text-3xl font-black text-zinc-900 dark:text-white">
                  ${product.price.toLocaleString()}
                </span>
              </div>

              <BuyButton product={product} />
            </div>

            {/* Shopping perks */}
            <div className="grid grid-cols-3 gap-2 border-t border-zinc-100 dark:border-zinc-900 pt-4 text-center">
              <div className="flex flex-col items-center p-3 rounded bg-zinc-50 dark:bg-zinc-900/30">
                <Truck size={16} className="text-zinc-400 mb-1" />
                <span className="font-mono text-[8px] font-bold uppercase tracking-wider text-zinc-500">
                  Free Shipping
                </span>
              </div>
              <div className="flex flex-col items-center p-3 rounded bg-zinc-50 dark:bg-zinc-900/30">
                <ShieldCheck size={16} className="text-zinc-400 mb-1" />
                <span className="font-mono text-[8px] font-bold uppercase tracking-wider text-zinc-500">
                  Lifetime Warranty
                </span>
              </div>
              <div className="flex flex-col items-center p-3 rounded bg-zinc-50 dark:bg-zinc-900/30">
                <RefreshCw size={16} className="text-zinc-400 mb-1" />
                <span className="font-mono text-[8px] font-bold uppercase tracking-wider text-zinc-500">
                  Easy Returns
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
