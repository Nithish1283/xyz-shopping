import { useState } from 'react'
import { createFileRoute, useRouter } from '@tanstack/react-router'
import {
  getProductsFn,
  getOrdersFn,
  createProductFn,
  updateProductFn,
  deleteProductFn,
  updateOrderStatusFn,
} from '../lib/db-services.js'
import {
  LayoutDashboard,
  Package,
  ListOrdered,
  Plus,
  Edit2,
  Trash2,
  TrendingUp,
  Boxes,
  DollarSign,
  ShoppingCart,
  AlertCircle,
  X,
  Check,
  RefreshCw,
  Clock,
  Truck,
  CheckCircle2,
  XCircle,
} from 'lucide-react'

export const Route = createFileRoute('/admin')({
  component: AdminDashboard,
  loader: async () => {
    const products = await getProductsFn()
    const orders = await getOrdersFn()
    return { products, orders }
  },
})

function AdminDashboard() {
  const { products, orders } = Route.useLoaderData()
  const router = useRouter()

  const [activeTab, setActiveTab] = useState<'overview' | 'products' | 'orders'>('overview')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  // Modal State
  const [showProductModal, setShowProductModal] = useState(false)
  const [editingProduct, setEditingProduct] = useState<any | null>(null) // null means "Add Product"

  // Form Fields
  const [name, setName] = useState('')
  const [image, setImage] = useState('')
  const [description, setDescription] = useState('')
  const [shortDescription, setShortDescription] = useState('')
  const [price, setPrice] = useState(0)
  const [stock, setStock] = useState(10)
  const [category, setCategory] = useState('Workspace')

  // Stats calculation
  const totalRevenue = orders.reduce((sum, order) => sum + order.totalAmount, 0)
  const totalStock = products.reduce((sum, product) => sum + product.stock, 0)
  const lowStockProducts = products.filter((p) => p.stock <= 5)
  const pendingOrders = orders.filter((o) => o.status === 'Pending')

  const openAddModal = () => {
    setEditingProduct(null)
    setName('')
    setImage('https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=800&q=80')
    setDescription('')
    setShortDescription('')
    setPrice(99)
    setStock(15)
    setCategory('Workspace')
    setError('')
    setShowProductModal(true)
  }

  const openEditModal = (product: any) => {
    setEditingProduct(product)
    setName(product.name)
    setImage(product.image)
    setDescription(product.description)
    setShortDescription(product.shortDescription)
    setPrice(product.price)
    setStock(product.stock)
    setCategory(product.category)
    setError('')
    setShowProductModal(true)
  }

  const handleProductSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !image.trim() || !description.trim() || !shortDescription.trim()) {
      setError('Please fill in all fields.')
      return
    }

    setLoading(true)
    setError('')

    try {
      if (editingProduct) {
        // Edit flow
        await updateProductFn({
          data: {
            id: editingProduct.id,
            name,
            image,
            description,
            shortDescription,
            price,
            stock,
            category,
          },
        })
      } else {
        // Add flow
        await createProductFn({
          data: {
            name,
            image,
            description,
            shortDescription,
            price,
            stock,
            category,
          },
        })
      }

      setShowProductModal(false)
      await router.invalidate() // Refresh loader data reactively
    } catch (err: any) {
      console.error(err)
      setError(err?.message || 'Action failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleDeleteProduct = async (id: number) => {
    if (!confirm('Are you sure you want to delete this product? All associated orders will be deleted.')) {
      return
    }

    setLoading(true)
    try {
      await deleteProductFn({ data: id })
      await router.invalidate()
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const handleUpdateOrderStatus = async (id: number, status: string) => {
    setLoading(true)
    try {
      await updateOrderStatusFn({ data: { id, status } })
      await router.invalidate()
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Pending':
        return (
          <span className="inline-flex items-center gap-1 rounded bg-amber-50 px-2 py-0.5 font-mono text-[10px] font-bold text-amber-600 dark:bg-amber-950/30 dark:text-amber-400">
            <Clock size={10} />
            PENDING
          </span>
        )
      case 'Processing':
        return (
          <span className="inline-flex items-center gap-1 rounded bg-blue-50 px-2 py-0.5 font-mono text-[10px] font-bold text-blue-600 dark:bg-blue-950/30 dark:text-blue-400">
            <RefreshCw size={10} className="animate-spin" />
            PROCESSING
          </span>
        )
      case 'Shipped':
        return (
          <span className="inline-flex items-center gap-1 rounded bg-indigo-50 px-2 py-0.5 font-mono text-[10px] font-bold text-indigo-600 dark:bg-indigo-950/30 dark:text-indigo-400">
            <Truck size={10} />
            SHIPPED
          </span>
        )
      case 'Cancelled':
        return (
          <span className="inline-flex items-center gap-1 rounded bg-red-50 px-2 py-0.5 font-mono text-[10px] font-bold text-red-600 dark:bg-red-950/30 dark:text-red-400">
            <XCircle size={10} />
            CANCELLED
          </span>
        )
      default:
        return null
    }
  }

  return (
    <div className="mx-auto max-w-7xl px-6 py-12">
      {/* Dashboard Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-zinc-200 dark:border-zinc-800 pb-8 mb-10">
        <div>
          <span className="font-mono text-xs font-bold tracking-widest text-zinc-400 uppercase">
            Administrative Panel
          </span>
          <h1 className="text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-white mt-1">
            System Dashboard
          </h1>
        </div>

        <button
          onClick={openAddModal}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-white px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-100 transition-all active:scale-95"
        >
          <Plus size={14} />
          NEW PRODUCT
        </button>
      </div>

      {/* Main Tabs */}
      <div className="flex gap-1.5 border-b border-zinc-200 dark:border-zinc-800 pb-4 mb-8">
        <button
          onClick={() => setActiveTab('overview')}
          className={`flex items-center gap-2 rounded-lg px-4 py-2 font-mono text-xs font-semibold tracking-wider uppercase transition-all ${
            activeTab === 'overview'
              ? 'bg-zinc-100 text-zinc-950 dark:bg-zinc-800 dark:text-white'
              : 'text-zinc-500 hover:text-zinc-900 dark:hover:text-white'
          }`}
        >
          <LayoutDashboard size={14} />
          OVERVIEW
        </button>
        <button
          onClick={() => setActiveTab('products')}
          className={`flex items-center gap-2 rounded-lg px-4 py-2 font-mono text-xs font-semibold tracking-wider uppercase transition-all ${
            activeTab === 'products'
              ? 'bg-zinc-100 text-zinc-950 dark:bg-zinc-800 dark:text-white'
              : 'text-zinc-500 hover:text-zinc-900 dark:hover:text-white'
          }`}
        >
          <Package size={14} />
          INVENTORY ({products.length})
        </button>
        <button
          onClick={() => setActiveTab('orders')}
          className={`flex items-center gap-2 rounded-lg px-4 py-2 font-mono text-xs font-semibold tracking-wider uppercase transition-all ${
            activeTab === 'orders'
              ? 'bg-zinc-100 text-zinc-950 dark:bg-zinc-800 dark:text-white'
              : 'text-zinc-500 hover:text-zinc-900 dark:hover:text-white'
          }`}
        >
          <ListOrdered size={14} />
          SALES ORDERS ({orders.length})
        </button>
      </div>

      {/* Overview Tab */}
      {activeTab === 'overview' && (
        <div className="space-y-8 animate-fade-in">
          {/* Overview Cards */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950/40">
              <div className="flex items-center justify-between text-zinc-400">
                <span className="font-mono text-[10px] font-bold tracking-wider uppercase">
                  Gross Revenue
                </span>
                <DollarSign size={18} className="text-emerald-500" />
              </div>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="text-2xl font-black font-mono text-zinc-900 dark:text-white">
                  ${totalRevenue.toLocaleString()}
                </span>
                <span className="font-mono text-[10px] font-bold text-emerald-500 inline-flex items-center gap-0.5">
                  <TrendingUp size={10} /> +100%
                </span>
              </div>
            </div>

            <div className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950/40">
              <div className="flex items-center justify-between text-zinc-400">
                <span className="font-mono text-[10px] font-bold tracking-wider uppercase">
                  Total Orders
                </span>
                <ShoppingCart size={18} className="text-blue-500" />
              </div>
              <div className="mt-2">
                <span className="text-2xl font-black font-mono text-zinc-900 dark:text-white">
                  {orders.length}
                </span>
                <span className="block font-mono text-[9px] text-zinc-400 mt-1 uppercase">
                  {pendingOrders.length} PENDING APPROVAL
                </span>
              </div>
            </div>

            <div className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950/40">
              <div className="flex items-center justify-between text-zinc-400">
                <span className="font-mono text-[10px] font-bold tracking-wider uppercase">
                  Active SKUs
                </span>
                <Boxes size={18} className="text-zinc-500 dark:text-white" />
              </div>
              <div className="mt-2">
                <span className="text-2xl font-black font-mono text-zinc-900 dark:text-white">
                  {products.length}
                </span>
                <span className="block font-mono text-[9px] text-zinc-400 mt-1 uppercase">
                  ACROSS {new Set(products.map((p) => p.category)).size} CATEGORIES
                </span>
              </div>
            </div>

            <div className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950/40">
              <div className="flex items-center justify-between text-zinc-400">
                <span className="font-mono text-[10px] font-bold tracking-wider uppercase">
                  Low Stock Alert
                </span>
                <AlertCircle size={18} className={lowStockProducts.length > 0 ? 'text-amber-500 animate-pulse' : 'text-zinc-400'} />
              </div>
              <div className="mt-2">
                <span className={`text-2xl font-black font-mono ${lowStockProducts.length > 0 ? 'text-amber-600 dark:text-amber-400' : 'text-zinc-900 dark:text-white'}`}>
                  {lowStockProducts.length}
                </span>
                <span className="block font-mono text-[9px] text-zinc-400 mt-1 uppercase">
                  ITEMS HAVE 5 OR LESS UNITS
                </span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Low stock alerts list */}
            <div className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950/40 lg:col-span-4">
              <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-zinc-400 mb-4 flex items-center gap-1.5">
                <AlertCircle size={14} className="text-amber-500" />
                LOW STOCK WARNINGS
              </h3>
              {lowStockProducts.length === 0 ? (
                <div className="rounded-lg bg-zinc-50 border border-zinc-100 p-4 text-center dark:bg-zinc-900/30 dark:border-zinc-800 py-12">
                  <Check className="h-6 w-6 text-emerald-500 mx-auto mb-2" />
                  <span className="font-mono text-[10px] text-zinc-400 font-bold uppercase">All stock levels green</span>
                </div>
              ) : (
                <div className="space-y-3">
                  {lowStockProducts.map((product) => (
                    <div key={product.id} className="flex items-center justify-between p-3 rounded-lg border border-zinc-100 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-900/10 text-xs">
                      <div className="truncate max-w-[150px] font-medium text-zinc-900 dark:text-white">
                        {product.name}
                      </div>
                      <span className={`font-mono font-bold ${product.stock === 0 ? 'text-red-600' : 'text-amber-600'}`}>
                        {product.stock} left
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Recent orders preview */}
            <div className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950/40 lg:col-span-8">
              <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-zinc-400 mb-4 flex items-center gap-1.5">
                <ListOrdered size={14} />
                RECENT ACTIVITY
              </h3>
              {orders.length === 0 ? (
                <div className="border border-dashed border-zinc-200 rounded-lg py-12 text-center dark:border-zinc-800">
                  <span className="font-mono text-xs text-zinc-400 uppercase">No orders registered yet</span>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left font-mono text-xs border-collapse">
                    <thead>
                      <tr className="border-b border-zinc-100 dark:border-zinc-800 text-zinc-400">
                        <th className="pb-3 uppercase font-bold text-[10px]">ORDER REF</th>
                        <th className="pb-3 uppercase font-bold text-[10px]">PRODUCT</th>
                        <th className="pb-3 uppercase font-bold text-[10px]">CUSTOMER</th>
                        <th className="pb-3 uppercase font-bold text-[10px]">TOTAL</th>
                        <th className="pb-3 uppercase font-bold text-[10px]">STATUS</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-100 dark:divide-zinc-900">
                      {orders.slice(0, 5).map((order) => (
                        <tr key={order.id} className="hover:bg-zinc-50/50 dark:hover:bg-zinc-900/10">
                          <td className="py-3 font-bold text-zinc-900 dark:text-white">#{order.id.toString().padStart(4, '0')}</td>
                          <td className="py-3 truncate max-w-[150px]">{order.productName}</td>
                          <td className="py-3 truncate max-w-[120px]">{order.customerName}</td>
                          <td className="py-3 font-bold text-zinc-900 dark:text-white">${order.totalAmount}</td>
                          <td className="py-3">{getStatusBadge(order.status)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Inventory Tab */}
      {activeTab === 'products' && (
        <div className="rounded-xl border border-zinc-200 bg-white overflow-hidden dark:border-zinc-800 dark:bg-zinc-950/20 animate-fade-in">
          {products.length === 0 ? (
            <div className="p-16 text-center">
              <Package className="h-10 w-10 text-zinc-300 mx-auto mb-3" />
              <p className="font-mono text-xs text-zinc-400 uppercase">Inventory is completely empty</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left font-mono text-xs border-collapse">
                <thead>
                  <tr className="border-b border-zinc-200 bg-zinc-50 px-6 py-4 dark:border-zinc-800 dark:bg-zinc-900/40 text-zinc-400">
                    <th className="p-4 uppercase font-bold text-[10px]">REF</th>
                    <th className="p-4 uppercase font-bold text-[10px]">PRODUCT DETAILS</th>
                    <th className="p-4 uppercase font-bold text-[10px]">CATEGORY</th>
                    <th className="p-4 uppercase font-bold text-[10px]">PRICE</th>
                    <th className="p-4 uppercase font-bold text-[10px]">STOCK</th>
                    <th className="p-4 uppercase font-bold text-[10px] text-right">ACTIONS</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
                  {products.map((product) => (
                    <tr key={product.id} className="hover:bg-zinc-50/50 dark:hover:bg-zinc-900/10">
                      <td className="p-4 font-bold text-zinc-400">#{product.id.toString().padStart(4, '0')}</td>
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <img
                            src={product.image}
                            alt={product.name}
                            className="h-10 w-10 rounded-lg object-cover border dark:border-zinc-800"
                          />
                          <div className="font-sans">
                            <div className="font-bold text-zinc-900 dark:text-white">{product.name}</div>
                            <div className="text-xs text-zinc-400 line-clamp-1">{product.shortDescription}</div>
                          </div>
                        </div>
                      </td>
                      <td className="p-4 uppercase font-bold text-zinc-500">{product.category}</td>
                      <td className="p-4 font-bold text-zinc-900 dark:text-white">${product.price}</td>
                      <td className="p-4">
                        <span className={`font-bold ${product.stock <= 0 ? 'text-red-500' : product.stock <= 5 ? 'text-amber-500' : 'text-zinc-900 dark:text-white'}`}>
                          {product.stock}
                        </span>
                      </td>
                      <td className="p-4 text-right">
                        <div className="flex justify-end gap-1.5">
                          <button
                            onClick={() => openEditModal(product)}
                            className="rounded p-1.5 border border-zinc-200 text-zinc-600 hover:bg-zinc-100 dark:border-zinc-800 dark:text-zinc-400 dark:hover:bg-zinc-900"
                            title="Edit"
                          >
                            <Edit2 size={12} />
                          </button>
                          <button
                            onClick={() => handleDeleteProduct(product.id)}
                            className="rounded p-1.5 border border-red-200 text-red-600 hover:bg-red-50 dark:border-red-900 dark:text-red-400 dark:hover:bg-red-950/30"
                            title="Delete"
                          >
                            <Trash2 size={12} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* Orders Tab */}
      {activeTab === 'orders' && (
        <div className="rounded-xl border border-zinc-200 bg-white overflow-hidden dark:border-zinc-800 dark:bg-zinc-950/20 animate-fade-in">
          {orders.length === 0 ? (
            <div className="p-16 text-center">
              <ListOrdered className="h-10 w-10 text-zinc-300 mx-auto mb-3" />
              <p className="font-mono text-xs text-zinc-400 uppercase">No orders registered yet</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left font-mono text-xs border-collapse">
                <thead>
                  <tr className="border-b border-zinc-200 bg-zinc-50 px-6 py-4 dark:border-zinc-800 dark:bg-zinc-900/40 text-zinc-400">
                    <th className="p-4 uppercase font-bold text-[10px]">ORDER REF</th>
                    <th className="p-4 uppercase font-bold text-[10px]">CUSTOMER DETAILS</th>
                    <th className="p-4 uppercase font-bold text-[10px]">ITEM PURCHASED</th>
                    <th className="p-4 uppercase font-bold text-[10px]">TOTAL AMOUNT</th>
                    <th className="p-4 uppercase font-bold text-[10px]">DATE</th>
                    <th className="p-4 uppercase font-bold text-[10px]">STATUS</th>
                    <th className="p-4 uppercase font-bold text-[10px] text-right">CHANGE STATUS</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
                  {orders.map((order) => (
                    <tr key={order.id} className="hover:bg-zinc-50/50 dark:hover:bg-zinc-900/10">
                      <td className="p-4 font-bold text-zinc-900 dark:text-white">#{order.id.toString().padStart(4, '0')}</td>
                      <td className="p-4 font-sans">
                        <div className="font-bold text-zinc-900 dark:text-white">{order.customerName}</div>
                        <div className="text-xs font-mono text-zinc-400">{order.customerEmail}</div>
                      </td>
                      <td className="p-4 font-sans font-semibold text-zinc-700 dark:text-zinc-300">
                        {order.productName} <span className="font-mono text-xs font-bold text-zinc-400">x{order.quantity}</span>
                      </td>
                      <td className="p-4 font-bold text-zinc-900 dark:text-white">${order.totalAmount}</td>
                      <td className="p-4 text-zinc-500 font-sans">
                        {new Date(order.createdAt || '').toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric',
                        })}
                      </td>
                      <td className="p-4">{getStatusBadge(order.status)}</td>
                      <td className="p-4 text-right">
                        <select
                          value={order.status}
                          onChange={(e) => handleUpdateOrderStatus(order.id, e.target.value)}
                          disabled={loading}
                          className="rounded border border-zinc-200 bg-transparent px-2 py-1 text-xs outline-none focus:border-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:focus:border-white"
                        >
                          <option value="Pending">Pending</option>
                          <option value="Processing">Processing</option>
                          <option value="Shipped">Shipped</option>
                          <option value="Cancelled">Cancelled</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* Product Form Modal */}
      {showProductModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-900/60 backdrop-blur-sm animate-fade-in">
          <div className="relative w-full max-w-lg overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-2xl dark:border-zinc-800 dark:bg-zinc-950">
            <div className="flex items-center justify-between border-b border-zinc-100 p-4 dark:border-zinc-800">
              <h3 className="font-mono text-sm font-bold tracking-wider text-zinc-900 dark:text-white">
                {editingProduct ? 'EDIT PREMIUM SKU' : 'ADD NEW PREMIUM SKU'}
              </h3>
              <button
                onClick={() => setShowProductModal(false)}
                className="rounded p-1 hover:bg-zinc-100 dark:hover:bg-zinc-900"
              >
                <X size={16} />
              </button>
            </div>

            <form onSubmit={handleProductSubmit} className="p-6 space-y-4 max-h-[80vh] overflow-y-auto">
              {error && (
                <div className="rounded-lg bg-red-50 border border-red-200 p-3 text-xs text-red-600 dark:bg-red-950/20 dark:border-red-900 dark:text-red-400">
                  {error}
                </div>
              )}

              <div>
                <label className="block font-mono text-[10px] font-bold tracking-wider text-zinc-500 uppercase mb-1">
                  Product Name
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Sleek Mechanical Keyboard"
                  className="w-full rounded-lg border border-zinc-200 bg-transparent px-3 py-2 text-sm text-zinc-900 outline-none focus:border-zinc-900 dark:border-zinc-800 dark:text-white dark:focus:border-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-mono text-[10px] font-bold tracking-wider text-zinc-500 uppercase mb-1">
                    Price (Whole USD)
                  </label>
                  <input
                    type="number"
                    min={1}
                    required
                    value={price}
                    onChange={(e) => setPrice(Number(e.target.value))}
                    className="w-full rounded-lg border border-zinc-200 bg-transparent px-3 py-2 text-sm text-zinc-900 outline-none focus:border-zinc-900 dark:border-zinc-800 dark:text-white dark:focus:border-white"
                  />
                </div>

                <div>
                  <label className="block font-mono text-[10px] font-bold tracking-wider text-zinc-500 uppercase mb-1">
                    Stock Quantity
                  </label>
                  <input
                    type="number"
                    min={0}
                    required
                    value={stock}
                    onChange={(e) => setStock(Number(e.target.value))}
                    className="w-full rounded-lg border border-zinc-200 bg-transparent px-3 py-2 text-sm text-zinc-900 outline-none focus:border-zinc-900 dark:border-zinc-800 dark:text-white dark:focus:border-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-mono text-[10px] font-bold tracking-wider text-zinc-500 uppercase mb-1">
                    Category
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full rounded-lg border border-zinc-200 bg-transparent px-3 py-2 text-sm text-zinc-900 outline-none focus:border-zinc-900 dark:border-zinc-800 dark:text-white dark:focus:border-white"
                  >
                    <option value="Peripherals">Peripherals</option>
                    <option value="Audio">Audio</option>
                    <option value="Workspace">Workspace</option>
                    <option value="Displays">Displays</option>
                    <option value="General">General</option>
                  </select>
                </div>

                <div>
                  <label className="block font-mono text-[10px] font-bold tracking-wider text-zinc-500 uppercase mb-1">
                    Image URL Suggestion
                  </label>
                  <input
                    type="text"
                    required
                    value={image}
                    onChange={(e) => setImage(e.target.value)}
                    placeholder="Enter image URL"
                    className="w-full rounded-lg border border-zinc-200 bg-transparent px-3 py-2 text-sm text-zinc-900 outline-none focus:border-zinc-900 dark:border-zinc-800 dark:text-white dark:focus:border-white"
                  />
                </div>
              </div>

              <div>
                <label className="block font-mono text-[10px] font-bold tracking-wider text-zinc-500 uppercase mb-1">
                  Short Description (Catalog Grid Preview)
                </label>
                <input
                  type="text"
                  required
                  maxLength={120}
                  value={shortDescription}
                  onChange={(e) => setShortDescription(e.target.value)}
                  placeholder="A short punchy preview description..."
                  className="w-full rounded-lg border border-zinc-200 bg-transparent px-3 py-2 text-sm text-zinc-900 outline-none focus:border-zinc-900 dark:border-zinc-800 dark:text-white dark:focus:border-white"
                />
              </div>

              <div>
                <label className="block font-mono text-[10px] font-bold tracking-wider text-zinc-500 uppercase mb-1">
                  Full Detailed Description
                </label>
                <textarea
                  required
                  rows={4}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Provide details about specs, features, size, material, etc."
                  className="w-full rounded-lg border border-zinc-200 bg-transparent px-3 py-2 text-sm text-zinc-900 outline-none focus:border-zinc-900 dark:border-zinc-800 dark:text-white dark:focus:border-white"
                />
              </div>

              <div className="pt-4 flex gap-3 border-t border-zinc-100 dark:border-zinc-900">
                <button
                  type="button"
                  onClick={() => setShowProductModal(false)}
                  className="flex-1 rounded-lg border border-zinc-200 py-2.5 font-mono text-xs font-bold text-zinc-600 hover:bg-zinc-50 dark:border-zinc-800 dark:text-zinc-400 dark:hover:bg-zinc-900"
                >
                  CANCEL
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-white font-mono text-xs font-bold dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-100"
                >
                  {loading ? 'SAVING...' : 'SAVE PRODUCT'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
