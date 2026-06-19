import { Link } from '@tanstack/react-router'
import { ShoppingBag, LayoutDashboard, Database } from 'lucide-react'

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-zinc-200 bg-white/80 backdrop-blur-md dark:border-zinc-800 dark:bg-zinc-950/80">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <div className="flex items-center gap-6">
          <Link to="/" className="flex items-center gap-2.5 font-mono text-lg font-bold tracking-tight text-zinc-900 dark:text-white hover:opacity-90">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-zinc-900 text-white dark:bg-white dark:text-zinc-950">
              <ShoppingBag size={18} />
            </div>
            <span className="font-extrabold tracking-wider">XYZ</span>
            <span className="font-light text-zinc-500">MANAGEMENT</span>
          </Link>
        </div>

        <nav className="flex items-center gap-2">
          <Link
            to="/"
            activeProps={{ className: 'bg-zinc-100 text-zinc-950 dark:bg-zinc-800 dark:text-white' }}
            inactiveProps={{ className: 'text-zinc-600 hover:bg-zinc-50 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-white' }}
            className="flex items-center gap-2 rounded-lg px-3.5 py-2 font-mono text-xs font-semibold tracking-wide transition-all"
            activeOptions={{ exact: true }}
          >
            <ShoppingBag size={14} />
            STOREFRONT
          </Link>

          <Link
            to="/admin"
            activeProps={{ className: 'bg-zinc-100 text-zinc-950 dark:bg-zinc-800 dark:text-white' }}
            inactiveProps={{ className: 'text-zinc-600 hover:bg-zinc-50 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-white' }}
            className="flex items-center gap-2 rounded-lg px-3.5 py-2 font-mono text-xs font-semibold tracking-wide transition-all"
          >
            <LayoutDashboard size={14} />
            ADMIN PANEL
          </Link>
        </nav>

        <div className="flex items-center gap-2 font-mono text-xs text-zinc-400">
          <Database size={12} className="text-emerald-500 animate-pulse" />
          <span className="hidden sm:inline">DB STATE:</span>
          <span className="rounded bg-emerald-50 px-1.5 py-0.5 text-[10px] font-bold text-emerald-600 dark:bg-emerald-950/30 dark:text-emerald-400">CONNECTED</span>
        </div>
      </div>
    </header>
  )
}
