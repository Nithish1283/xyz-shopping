import { useEffect, useState } from 'react'
import { createCheckoutSession, getStripeEnabled } from '@/lib/stripe'
import { createOrderFn } from '@/lib/db-services'
import { ShoppingCart, CheckCircle, AlertTriangle, X } from 'lucide-react'

export interface ProductInfo {
  id: number
  name: string
  price: number
  stock: number
  shortDescription: string
}

export function BuyButton({
  product,
  className = '',
}: {
  product: ProductInfo
  className?: string
}) {
  const [loading, setLoading] = useState(false)
  const [stripeEnabled, setStripeEnabled] = useState<boolean | null>(null)
  const [showModal, setShowModal] = useState(false)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    getStripeEnabled().then(setStripeEnabled)
  }, [])

  const handleStripeCheckout = async () => {
    setLoading(true)
    try {
      const url = await createCheckoutSession({ data: product.id })
      if (url) {
        window.location.href = url
      }
    } catch (error) {
      console.error('Checkout error:', error)
      setError('Stripe checkout failed. Please try again or use Mock Purchase.')
      setLoading(false)
    }
  }

  const handleMockCheckout = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !email.trim()) {
      setError('Please fill in all fields.')
      return
    }

    setLoading(true)
    setError('')

    try {
      // Create mock order
      await createOrderFn({
        data: {
          productId: product.id,
          productName: product.name,
          quantity: 1,
          totalAmount: product.price,
          customerEmail: email,
          customerName: name,
        },
      })

      // Redirect to success page
      window.location.href = `/checkout/success?productId=${product.id}&name=${encodeURIComponent(name)}&email=${encodeURIComponent(email)}`
    } catch (err: any) {
      console.error('Mock checkout error:', err)
      setError(err?.message || 'Mock checkout failed. Please try again.')
      setLoading(false)
    }
  }

  const isOutOfStock = product.stock <= 0

  if (isOutOfStock) {
    return (
      <button
        disabled
        className="inline-flex items-center gap-2 rounded-lg bg-zinc-100 px-6 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-zinc-400 dark:bg-zinc-900 dark:text-zinc-600 cursor-not-allowed"
      >
        <AlertTriangle size={14} />
        OUT OF STOCK
      </button>
    )
  }

  return (
    <>
      <button
        onClick={stripeEnabled ? handleStripeCheckout : () => setShowModal(true)}
        disabled={loading || stripeEnabled === null}
        className={`inline-flex items-center gap-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-white active:scale-95 disabled:opacity-50 disabled:pointer-events-none transition-all duration-150 px-6 py-2.5 font-mono text-xs font-bold uppercase tracking-wider dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-100 ${className}`}
      >
        <ShoppingCart size={14} />
        {loading ? 'Processing...' : stripeEnabled ? 'BUY NOW' : 'MOCK PURCHASE'}
      </button>

      {/* Mock Purchase Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-900/60 backdrop-blur-sm animate-fade-in">
          <div className="relative w-full max-w-md overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-2xl dark:border-zinc-800 dark:bg-zinc-950">
            <div className="flex items-center justify-between border-b border-zinc-100 p-4 dark:border-zinc-800">
              <h3 className="font-mono text-sm font-bold tracking-wider text-zinc-900 dark:text-white">
                MOCK CHECKOUT
              </h3>
              <button
                onClick={() => {
                  setShowModal(false)
                  setError('')
                }}
                className="rounded p-1 hover:bg-zinc-100 dark:hover:bg-zinc-900"
              >
                <X size={16} />
              </button>
            </div>

            <form onSubmit={handleMockCheckout} className="p-6">
              <div className="mb-4 rounded-lg bg-zinc-50 p-4 text-xs font-mono dark:bg-zinc-900/50">
                <div className="flex justify-between font-bold text-zinc-900 dark:text-white border-b border-zinc-200 dark:border-zinc-800 pb-2 mb-2">
                  <span>ITEM</span>
                  <span>TOTAL</span>
                </div>
                <div className="flex justify-between text-zinc-600 dark:text-zinc-400">
                  <span className="truncate max-w-[250px]">{product.name}</span>
                  <span className="font-bold text-zinc-900 dark:text-white">${product.price.toLocaleString()}</span>
                </div>
              </div>

              {error && (
                <div className="mb-4 rounded-lg bg-red-50 border border-red-200 p-3 text-xs text-red-600 dark:bg-red-950/20 dark:border-red-900 dark:text-red-400 font-medium">
                  {error}
                </div>
              )}

              <div className="space-y-4">
                <div>
                  <label className="block font-mono text-[10px] font-bold tracking-wider text-zinc-500 uppercase mb-1">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    className="w-full rounded-lg border border-zinc-200 bg-transparent px-3 py-2 text-sm text-zinc-900 outline-none focus:border-zinc-900 dark:border-zinc-800 dark:text-white dark:focus:border-white"
                  />
                </div>

                <div>
                  <label className="block font-mono text-[10px] font-bold tracking-wider text-zinc-500 uppercase mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-lg border border-zinc-200 bg-transparent px-3 py-2 text-sm text-zinc-900 outline-none focus:border-zinc-900 dark:border-zinc-800 dark:text-white dark:focus:border-white"
                  />
                </div>
              </div>

              <div className="mt-6 flex gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setShowModal(false)
                    setError('')
                  }}
                  className="flex-1 rounded-lg border border-zinc-200 py-2.5 font-mono text-xs font-bold text-zinc-600 hover:bg-zinc-50 dark:border-zinc-800 dark:text-zinc-400 dark:hover:bg-zinc-900"
                >
                  CANCEL
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-white font-mono text-xs font-bold dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-100"
                >
                  {loading ? 'PURCHASING...' : 'CONFIRM ORDER'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  )
}
