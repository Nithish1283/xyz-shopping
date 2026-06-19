import { useState } from 'react'
import { Link, createFileRoute } from '@tanstack/react-router'
import { getProductsFn } from '@/lib/db-services.js'
import { BuyButton } from '@/components/BuyButton.js'
import { Search, SlidersHorizontal, Package, Tag, BadgeAlert } from 'lucide-react'

export const Route = createFileRoute('/')({
  component: ProductsIndex,
  loader: async () => {
    return await getProductsFn()
  },
})

function ProductsIndex() {
  const products = Route.useLoaderData()
  const [search, setSearch] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')

  // Get unique categories from products
  const categories = ['All', ...new Set(products.map((p) => p.category))]

  // Filter products based on search and category
  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(search.toLowerCase()) ||
      product.shortDescription.toLowerCase().includes(search.toLowerCase())
    const matchesCategory =
      selectedCategory === 'All' || product.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  return (
    <div className="mx-auto max-w-7xl px-6 py-12">
      {/* Hero Section */}
      <div className="relative mb-16 overflow-hidden rounded-2xl bg-zinc-900 px-8 py-16 text-center text-white dark:bg-white dark:text-zinc-950 shadow-xl">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.15),rgba(255,255,255,0))]" />
        <div className="relative z-10 mx-auto max-w-2xl">
          <span className="font-mono text-xs font-bold tracking-widest text-zinc-400 dark:text-zinc-500 uppercase">
            Sleek, Premium, Curated
          </span>
          <h1 className="mt-4 text-4xl sm:text-5xl font-extrabold tracking-tight">
            XYZ SHOPPING
          </h1>
          <p className="mt-4 text-sm text-zinc-400 dark:text-zinc-600 font-mono">
            Elevating everyday-carry, workspace gear, and peripherals with uncompromised precision and design.
          </p>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="mb-12 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-zinc-200 dark:border-zinc-800 pb-6">
        {/* Search */}
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
          <input
            type="text"
            placeholder="Search premium products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-lg border border-zinc-200 bg-white pl-10 pr-4 py-2 text-sm outline-none transition-all focus:border-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:focus:border-white"
          />
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap items-center gap-2">
          <SlidersHorizontal className="h-4 w-4 text-zinc-400 mr-2" />
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`rounded-lg px-3.5 py-1.5 font-mono text-xs font-semibold tracking-wider transition-all uppercase ${
                selectedCategory === category
                  ? 'bg-zinc-900 text-white dark:bg-white dark:text-zinc-950'
                  : 'bg-zinc-100 hover:bg-zinc-200 text-zinc-600 dark:bg-zinc-900 dark:hover:bg-zinc-800 dark:text-zinc-400'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Product Grid */}
      {filteredProducts.length === 0 ? (
        <div className="flex flex-col items-center justify-center border border-dashed border-zinc-200 rounded-2xl py-24 text-center dark:border-zinc-800">
          <Package className="h-12 w-12 text-zinc-300 dark:text-zinc-700 mb-4" />
          <h3 className="font-mono text-sm font-bold uppercase tracking-wider text-zinc-900 dark:text-white mb-1">
            No products found
          </h3>
          <p className="text-xs text-zinc-400 max-w-sm">
            Try adjusting your filters or search keywords, or add products in the admin panel.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => {
            const isLowStock = product.stock > 0 && product.stock <= 5
            const isOutOfStock = product.stock <= 0

            return (
              <div
                key={product.id}
                className="group relative flex flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950/40 transition-all hover:shadow-md"
              >
                {/* Image Section */}
                <div className="aspect-[4/3] w-full overflow-hidden bg-zinc-100 dark:bg-zinc-900">
                  <Link
                    to="/products/$productId"
                    params={{
                      productId: product.id.toString(),
                    }}
                    className="block h-full w-full"
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-full w-full object-cover object-center transition-all duration-300 group-hover:scale-105"
                    />
                  </Link>
                </div>

                {/* Content Section */}
                <div className="flex flex-1 flex-col p-6">
                  {/* Category and Stock Badge */}
                  <div className="flex items-center justify-between mb-3">
                    <span className="inline-flex items-center gap-1 rounded bg-zinc-100 px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-zinc-500 dark:bg-zinc-900 dark:text-zinc-400">
                      <Tag size={10} />
                      {product.category}
                    </span>

                    {isOutOfStock ? (
                      <span className="inline-flex items-center gap-1 rounded bg-red-50 px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-red-600 dark:bg-red-950/30 dark:text-red-400">
                        Sold Out
                      </span>
                    ) : isLowStock ? (
                      <span className="inline-flex items-center gap-1 rounded bg-amber-50 px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-amber-600 dark:bg-amber-950/30 dark:text-amber-400 animate-pulse">
                        <BadgeAlert size={10} />
                        Only {product.stock} Left
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 rounded bg-emerald-50 px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-emerald-600 dark:bg-emerald-950/30 dark:text-emerald-400">
                        {product.stock} In Stock
                      </span>
                    )}
                  </div>

                  {/* Title and Short Desc */}
                  <div className="flex-1">
                    <h3 className="font-sans text-lg font-bold text-zinc-900 dark:text-white hover:text-zinc-700 dark:hover:text-zinc-300">
                      <Link
                        to="/products/$productId"
                        params={{
                          productId: product.id.toString(),
                        }}
                      >
                        {product.name}
                      </Link>
                    </h3>
                    <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400 line-clamp-2">
                      {product.shortDescription}
                    </p>
                  </div>

                  {/* Price and Action */}
                  <div className="mt-6 flex items-center justify-between border-t border-zinc-100 dark:border-zinc-900 pt-4">
                    <span className="font-mono text-xl font-extrabold text-zinc-900 dark:text-white">
                      ${product.price.toLocaleString()}
                    </span>
                    <BuyButton product={product} />
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
