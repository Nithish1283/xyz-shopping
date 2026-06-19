import { Link, createFileRoute } from '@tanstack/react-router'
import { CheckCircle, ArrowRight, Printer, Shield } from 'lucide-react'

type SuccessSearch = {
  productId?: number
  name?: string
  email?: string
}

export const Route = createFileRoute('/checkout/success')({
  component: CheckoutSuccess,
  validateSearch: (search: Record<string, unknown>): SuccessSearch => {
    return {
      productId: search.productId ? Number(search.productId) : undefined,
      name: search.name ? String(search.name) : undefined,
      email: search.email ? String(search.email) : undefined,
    }
  },
})

function CheckoutSuccess() {
  const { productId, name, email } = Route.useSearch()
  const orderRef = Math.floor(100000 + Math.random() * 900000)

  return (
    <div className="mx-auto max-w-2xl px-6 py-16 flex items-center justify-center min-h-[calc(100vh-4rem)]">
      <div className="w-full rounded-2xl border border-zinc-200 bg-white p-8 dark:border-zinc-800 dark:bg-zinc-950/40 shadow-xl text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 dark:bg-emerald-950/30 dark:text-emerald-400 mb-6">
          <CheckCircle size={32} />
        </div>

        <h1 className="text-3xl font-extrabold text-zinc-900 dark:text-white">
          Payment Successful!
        </h1>
        <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
          Your order has been recorded and is currently being processed.
        </p>

        {/* Invoice Receipt */}
        <div className="mt-8 border border-zinc-200 rounded-xl overflow-hidden dark:border-zinc-800 text-left">
          <div className="bg-zinc-50 px-4 py-3 border-b border-zinc-200 dark:bg-zinc-900/50 dark:border-zinc-800 flex justify-between items-center">
            <span className="font-mono text-[10px] font-bold tracking-wider text-zinc-400">
              TRANSACTION RECEIPT
            </span>
            <span className="font-mono text-xs text-zinc-500 font-semibold">
              REF: #{orderRef}
            </span>
          </div>

          <div className="p-4 space-y-3 font-mono text-xs text-zinc-600 dark:text-zinc-400">
            {name && (
              <div className="flex justify-between">
                <span className="text-zinc-400">CUSTOMER:</span>
                <span className="font-semibold text-zinc-900 dark:text-white">{name}</span>
              </div>
            )}
            {email && (
              <div className="flex justify-between">
                <span className="text-zinc-400">EMAIL:</span>
                <span className="font-semibold text-zinc-900 dark:text-white">{email}</span>
              </div>
            )}
            <div className="flex justify-between border-t border-dashed border-zinc-200 dark:border-zinc-800 pt-3">
              <span className="text-zinc-400">STATUS:</span>
              <span className="rounded bg-emerald-50 px-1.5 py-0.5 text-[10px] font-bold text-emerald-600 dark:bg-emerald-950/30 dark:text-emerald-400 uppercase">
                PAID & APPROVED
              </span>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col sm:flex-row gap-3">
          <Link
            to="/"
            className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-white px-6 py-2.5 font-mono text-xs font-bold uppercase tracking-wider dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-100 transition-all"
          >
            CONTINUE SHOPPING
            <ArrowRight size={14} />
          </Link>
          <Link
            to="/admin"
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-zinc-200 px-6 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-zinc-600 hover:bg-zinc-50 dark:border-zinc-800 dark:text-zinc-400 dark:hover:bg-zinc-900 transition-all"
          >
            GO TO DASHBOARD
          </Link>
        </div>

        <div className="mt-6 flex items-center justify-center gap-4 text-[10px] font-mono text-zinc-400">
          <span className="flex items-center gap-1">
            <Shield size={12} className="text-zinc-400" /> Secure SSL Connection
          </span>
        </div>
      </div>
    </div>
  )
}
