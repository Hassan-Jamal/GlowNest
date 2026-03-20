"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { motion } from "framer-motion"
import {
  ArrowLeft,
  Plus,
  Minus,
  Trash2,
  Search,
  ShoppingBag,
  CreditCard,
  MapPin,
  Banknote,
  User,
  Mail,
  Phone,
  FileText
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { useRealtimeData } from "@/hooks/useRealtimeData"
import toast from "react-hot-toast"

export default function NewOrderPage() {
  const router = useRouter()
  const { data } = useRealtimeData()
  const [loading, setLoading] = useState(false)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedProducts, setSelectedProducts] = useState<any[]>([])
  const [customer, setCustomer] = useState({
    name: "",
    email: "",
    phone: "",
    address: ""
  })
  const [paymentMethod, setPaymentMethod] = useState("credit_card")
  const [notes, setNotes] = useState("")

  const products = (data?.products ?? []).filter(
    (product: any) =>
      (product.name || "").toLowerCase().includes(searchTerm.toLowerCase()) ||
      (product.description || "").toLowerCase().includes(searchTerm.toLowerCase())
  )

  const addProduct = (product: any) => {
    const existingItem = selectedProducts.find(item => item.id === product.id)
    if (existingItem) {
      setSelectedProducts(prev =>
        prev.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      )
    } else {
      setSelectedProducts(prev => [...prev, { ...product, quantity: 1 }])
    }
  }

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeProduct(productId)
    } else {
      setSelectedProducts(prev =>
        prev.map(item =>
          item.id === productId ? { ...item, quantity } : item
        )
      )
    }
  }

  const removeProduct = (productId: string) => {
    setSelectedProducts(prev => prev.filter(item => item.id !== productId))
  }

  const calculateTotal = () => {
    return selectedProducts.reduce((total, item) => total + (item.price * item.quantity), 0)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (selectedProducts.length === 0) {
      toast.error("Please add at least one product")
      return
    }

    if (!customer.name || !customer.email || !customer.phone || !customer.address) {
      toast.error("Please fill in all customer details")
      return
    }

    setLoading(true)

    try {
      const orderData = {
        customer,
        items: selectedProducts.map(item => ({
          productId: item.id,
          name: item.name,
          price: item.price,
          quantity: item.quantity,
          image: item.image
        })),
        total: calculateTotal(),
        status: "pending",
        paymentMethod,
        notes,
        orderDate: new Date().toISOString()
      }

      // Create order via API
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(orderData),
      })

      if (response.ok) {
        toast.success("Order created successfully!")
        router.push("/admin/orders")
      } else {
        const error = await response.json()
        toast.error(error.message || "Failed to create order")
      }
    } catch (error) {
      console.error("Error creating order:", error)
      toast.error("Failed to create order")
    } finally {
      setLoading(false)
    }
  }

  const paymentOptions = [
    { value: "credit_card", label: "Credit Card", icon: CreditCard },
    { value: "bank_transfer", label: "Bank Transfer", icon: Banknote },
    { value: "cash_on_delivery", label: "Cash on Delivery", icon: MapPin }
  ]

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-4">
          <Link href="/admin/orders">
            <Button variant="outline" className="flex items-center border-[var(--nude)] hover:bg-[var(--muted)]">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Create New Order</h1>
            <p className="text-sm text-gray-600">Add products and customer details</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Product Selection */}
        <div className="lg:col-span-2 space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl p-6 shadow-md border border-[var(--nude)]"
          >
            <div className="flex items-center gap-2 mb-4">
              <div className="p-2 bg-[var(--gold)]/10 rounded-lg">
                <Search className="h-5 w-5 text-[var(--gold)]" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900">Select Products</h3>
            </div>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search by name or description..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[var(--gold)] focus:border-[var(--gold)] transition-colors"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="bg-white rounded-2xl p-6 shadow-md border border-[var(--nude)]"
          >
            <div className="flex items-center gap-2 mb-4">
              <div className="p-2 bg-[var(--gold)]/10 rounded-lg">
                <ShoppingBag className="h-5 w-5 text-[var(--gold)]" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900">Products</h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-h-[420px] overflow-y-auto">
              {products.length === 0 ? (
                <p className="col-span-2 text-gray-500 text-center py-8">No products match your search.</p>
              ) : (
                products.map((product: any) => (
                  <div
                    key={product.id}
                    className="flex items-start gap-3 p-4 rounded-xl border border-[var(--nude)] hover:border-[var(--gold)]/40 hover:bg-[var(--muted)]/50 transition-all"
                  >
                    <img
                      src={product.image || "/placeholder.svg"}
                      alt={product.name}
                      className="w-14 h-14 object-cover rounded-lg shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium text-gray-900 truncate text-sm">{product.name}</h4>
                      <p className="text-xs text-gray-500 line-clamp-2 mt-0.5">{product.description}</p>
                      <p className="text-sm font-semibold text-[var(--gold)] mt-1">Rs. {Number(product.price || 0).toLocaleString()}</p>
                      <Button
                        onClick={() => addProduct(product)}
                        size="sm"
                        className="mt-2 bg-[var(--gold)] hover:bg-[var(--gold)]/90 text-white text-xs"
                      >
                        <Plus className="w-3 h-3 mr-1" />
                        Add
                      </Button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </motion.div>
        </div>

        {/* Sidebar: Customer, Payment, Cart, Total */}
        <div className="space-y-6">
          {/* Customer Details */}
          <motion.div
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-2xl p-6 shadow-md border border-[var(--nude)]"
          >
            <div className="flex items-center gap-2 mb-4">
              <div className="p-2 bg-[var(--gold)]/10 rounded-lg">
                <User className="h-5 w-5 text-[var(--gold)]" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900">Customer Details</h3>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Full Name *</label>
                <input
                  type="text"
                  value={customer.name}
                  onChange={(e) => setCustomer((prev) => ({ ...prev, name: e.target.value }))}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[var(--gold)] focus:border-[var(--gold)]"
                  placeholder="Customer name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email *</label>
                <input
                  type="email"
                  value={customer.email}
                  onChange={(e) => setCustomer((prev) => ({ ...prev, email: e.target.value }))}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[var(--gold)] focus:border-[var(--gold)]"
                  placeholder="customer@email.com"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Phone *</label>
                <input
                  type="tel"
                  value={customer.phone}
                  onChange={(e) => setCustomer((prev) => ({ ...prev, phone: e.target.value }))}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[var(--gold)] focus:border-[var(--gold)]"
                  placeholder="+92 300 0000000"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Delivery Address *</label>
                <textarea
                  value={customer.address}
                  onChange={(e) => setCustomer((prev) => ({ ...prev, address: e.target.value }))}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[var(--gold)] focus:border-[var(--gold)] resize-none"
                  rows={3}
                  placeholder="Full delivery address"
                />
              </div>
            </div>
          </motion.div>

          {/* Payment Method */}
          <motion.div
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.15 }}
            className="bg-white rounded-2xl p-6 shadow-md border border-[var(--nude)]"
          >
            <div className="flex items-center gap-2 mb-4">
              <div className="p-2 bg-[var(--gold)]/10 rounded-lg">
                <CreditCard className="h-5 w-5 text-[var(--gold)]" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900">Payment Method</h3>
            </div>
            <div className="space-y-3">
              {paymentOptions.map((opt) => {
                const Icon = opt.icon
                return (
                  <label
                    key={opt.value}
                    className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-all ${
                      paymentMethod === opt.value
                        ? "border-[var(--gold)] bg-[var(--gold)]/5"
                        : "border-[var(--nude)] hover:border-[var(--gold)]/40"
                    }`}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      value={opt.value}
                      checked={paymentMethod === opt.value}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className="w-4 h-4 text-[var(--gold)] focus:ring-[var(--gold)]"
                    />
                    <Icon className="h-5 w-5 text-[var(--gold)]" />
                    <span className="text-sm font-medium text-gray-700">{opt.label}</span>
                  </label>
                )
              })}
            </div>
          </motion.div>

          {/* Notes (optional) */}
          <motion.div
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-2xl p-6 shadow-md border border-[var(--nude)]"
          >
            <div className="flex items-center gap-2 mb-2">
              <FileText className="h-5 w-5 text-[var(--gold)]" />
              <h3 className="text-lg font-semibold text-gray-900">Notes</h3>
            </div>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[var(--gold)] focus:border-[var(--gold)] resize-none"
              rows={2}
              placeholder="Optional order notes"
            />
          </motion.div>

          {/* Order Items */}
          <motion.div
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.25 }}
            className="bg-white rounded-2xl p-6 shadow-md border border-[var(--nude)]"
          >
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Order Items ({selectedProducts.length})</h3>
            {selectedProducts.length === 0 ? (
              <p className="text-gray-500 text-center py-6 text-sm">No products added yet. Search and add above.</p>
            ) : (
              <div className="space-y-3 max-h-[240px] overflow-y-auto">
                {selectedProducts.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between gap-2 p-3 rounded-xl bg-[var(--muted)] border border-[var(--nude)]"
                  >
                    <div className="flex items-center gap-2 min-w-0 flex-1">
                      <img
                        src={item.image || "/placeholder.svg"}
                        alt={item.name}
                        className="w-10 h-10 object-cover rounded-lg shrink-0"
                      />
                      <div className="min-w-0">
                        <p className="font-medium text-gray-900 text-sm truncate">{item.name}</p>
                        <p className="text-xs text-gray-500">Rs. {Number(item.price || 0).toLocaleString()} each</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 shrink-0">
                      <Button
                        size="sm"
                        variant="outline"
                        className="h-8 w-8 p-0 border-[var(--nude)]"
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      >
                        <Minus className="w-3 h-3" />
                      </Button>
                      <span className="w-7 text-center text-sm font-medium">{item.quantity}</span>
                      <Button
                        size="sm"
                        variant="outline"
                        className="h-8 w-8 p-0 border-[var(--nude)]"
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      >
                        <Plus className="w-3 h-3" />
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        className="h-8 w-8 p-0 text-red-600 border-red-200 hover:bg-red-50"
                        onClick={() => removeProduct(item.id)}
                      >
                        <Trash2 className="w-3 h-3" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </motion.div>

          {/* Total & Submit */}
          <motion.div
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-[var(--gold)] rounded-2xl p-6 text-white shadow-lg border border-[var(--gold-light)]"
          >
            <div className="flex justify-between items-center mb-4">
              <span className="text-lg font-semibold">Total</span>
              <span className="text-2xl font-bold">Rs. {calculateTotal().toLocaleString()}</span>
            </div>
            <Button
              onClick={handleSubmit}
              disabled={loading || selectedProducts.length === 0}
              className="w-full bg-white text-[var(--gold)] hover:bg-white/90 font-semibold py-6 rounded-xl"
            >
              {loading ? "Creating Order..." : "Create Order"}
            </Button>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
