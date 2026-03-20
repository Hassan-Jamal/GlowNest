"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { useState, useEffect, Suspense } from "react"
import { motion } from "framer-motion"
import { Search, Package, Truck, CheckCircle, Clock, XCircle, MapPin, Phone, Mail, Calendar, CreditCard, ArrowLeft } from "lucide-react"
import { useSearchParams, useRouter } from "next/navigation"
import toast from "react-hot-toast"
import Link from "next/link"

interface Order {
  id: string
  customer_name: string
  email: string
  phone: string
  address: string
  city?: string
  postal_code?: string
  items: Array<{
    product_id?: string
    productId?: string
    product_name?: string
    productName?: string
    name?: string
    quantity: number
    price: number
  }>
  total_amount: number
  status: "pending" | "processing" | "shipped" | "delivered" | "cancelled"
  created_at: string
  updated_at: string
}

const statusConfig = {
  pending: {
    label: "Order Pending",
    color: "text-yellow-600",
    bgColor: "bg-yellow-50",
    borderColor: "border-yellow-200",
    icon: Clock,
    description: "Your order has been received and is being processed",
    step: 0
  },
  processing: {
    label: "Processing",
    color: "text-blue-600",
    bgColor: "bg-blue-50",
    borderColor: "border-blue-200",
    icon: Package,
    description: "Your order is being prepared for shipment",
    step: 1
  },
  shipped: {
    label: "Shipped",
    color: "text-[var(--gold)]",
    bgColor: "bg-[var(--gold)]/10",
    borderColor: "border-[var(--gold)]/30",
    icon: Truck,
    description: "Your order is on its way to you",
    step: 2
  },
  delivered: {
    label: "Delivered",
    color: "text-green-600",
    bgColor: "bg-green-50",
    borderColor: "border-green-200",
    icon: CheckCircle,
    description: "Your order has been delivered successfully",
    step: 3
  },
  cancelled: {
    label: "Cancelled",
    color: "text-red-600",
    bgColor: "bg-red-50",
    borderColor: "border-red-200",
    icon: XCircle,
    description: "Your order has been cancelled",
    step: -1
  }
}

function TrackOrderContent() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const [orderId, setOrderId] = useState("")
  const [email, setEmail] = useState("")
  const [order, setOrder] = useState<Order | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  // Auto-search if orderId is provided in URL
  useEffect(() => {
    const urlOrderId = searchParams.get("orderId")
    if (urlOrderId && !order) {
      setOrderId(urlOrderId)
      // Auto-search after component mounts
      const timer = setTimeout(() => {
        const params = new URLSearchParams()
        params.append("orderId", urlOrderId)
        
        setLoading(true)
        fetch(`/api/orders/track?${params}`)
          .then(async (res) => {
            const ct = res.headers.get("content-type") || ""
            if (!ct.includes("application/json")) return { success: false, error: "Invalid response" }
            return res.json()
          })
          .then(result => {
            if (result.success && result.data) {
              setOrder(result.data)
              toast.success("Order found!")
            } else {
              setError(result.error || "Order not found")
            }
          })
          .catch(error => {
            console.error("Error tracking order:", error)
            setError("Failed to track order. Please try again.")
          })
          .finally(() => setLoading(false))
      }, 300)
      return () => clearTimeout(timer)
    }
  }, [searchParams, order])

  const handleSearch = async (e?: React.FormEvent) => {
    if (e) e.preventDefault()
    
    if (!orderId.trim() && !email.trim()) {
      toast.error("Please enter either Order ID or Email")
      return
    }

    setLoading(true)
    setError("")
    setOrder(null)

    try {
      const params = new URLSearchParams()
      if (orderId.trim()) params.append("orderId", orderId.trim())
      if (email.trim()) params.append("email", email.trim())

      const response = await fetch(`/api/orders/track?${params}`)
      const contentType = response.headers.get("content-type") || ""
      const result = contentType.includes("application/json") ? await response.json() : { success: false, error: "Invalid response" }

      if (result.success && result.data) {
        setOrder(result.data)
        toast.success("Order found!")
      } else {
        setError(result.error || "Order not found")
        toast.error(result.error || "Order not found")
      }
    } catch (error) {
      console.error("Error tracking order:", error)
      setError("Failed to track order. Please try again.")
      toast.error("Failed to track order")
    } finally {
      setLoading(false)
    }
  }

  const getStatusIcon = (status: keyof typeof statusConfig) => {
    const Icon = statusConfig[status].icon
    return <Icon className="h-6 w-6" />
  }

  const getStatusTimeline = (currentStatus: string) => {
    if (currentStatus === "cancelled") {
      return null
    }

    const statuses = ["pending", "processing", "shipped", "delivered"]
    const currentIndex = statuses.indexOf(currentStatus)
    
    return statuses.map((status, index) => {
      const isCompleted = index <= currentIndex
      const isCurrent = index === currentIndex
      const config = statusConfig[status as keyof typeof statusConfig]
      
      return (
        <div key={status} className="flex flex-col items-center flex-1">
          <div className={`flex items-center justify-center w-12 h-12 rounded-full border-2 transition-all ${
            isCompleted 
              ? `${config.bgColor} ${config.borderColor} ${config.color}` 
              : "bg-gray-100 border-gray-200 text-gray-400"
          } ${isCurrent ? 'ring-4 ring-offset-2 ' + config.bgColor.replace('bg-', 'ring-') : ''}`}>
            {getStatusIcon(status as keyof typeof statusConfig)}
          </div>
          <div className="mt-3 text-center">
            <p className={`text-sm font-semibold ${
              isCompleted ? config.color : "text-gray-500"
            }`}>
              {config.label}
            </p>
            {isCurrent && (
              <p className="text-xs text-gray-600 mt-1 max-w-[120px]">{config.description}</p>
            )}
          </div>
          {index < statuses.length - 1 && (
            <div className={`absolute top-6 left-1/2 w-full h-0.5 ${
              isCompleted ? "bg-[var(--gold)]" : "bg-gray-200"
            }`} style={{ width: 'calc(100% - 3rem)', transform: 'translateX(50%)' }} />
          )}
        </div>
      )
    })
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <Header />

      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <Link href="/" className="inline-flex items-center text-[var(--gold)] hover:opacity-90 mb-4 group">
            <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
            Back to Home
          </Link>
          <h1 className="text-4xl md:text-5xl font-serif font-bold mb-2 text-gray-900">Track Your Order</h1>
          <p className="text-gray-600 text-lg">Enter your Order ID or Email to check the status of your order</p>
        </motion.div>

        {/* Search Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 mb-8"
        >
          <form onSubmit={handleSearch} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="orderId" className="block text-sm font-semibold text-gray-700 mb-2">
                  Order ID
                </label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    id="orderId"
                    value={orderId}
                    onChange={(e) => setOrderId(e.target.value)}
                    placeholder="e.g., 123e4567-e89b-12d3-a456-426614174000"
                    className="w-full pl-10 pr-4 py-3 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-[var(--gold)] focus:border-[var(--gold)] transition-colors"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="email"
                    id="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    className="w-full pl-10 pr-4 py-3 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-[var(--gold)] focus:border-[var(--gold)] transition-colors"
                  />
                </div>
              </div>
            </div>
            
            <div className="text-center pt-2">
              <Button
                type="submit"
                disabled={loading}
                className="bg-[var(--gold)] hover:bg-[var(--gold)]/90 text-white px-8 py-6 text-lg font-semibold shadow-lg hover:shadow-xl transition-all"
              >
                {loading ? (
                  <div className="flex items-center">
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                    Searching...
                  </div>
                ) : (
                  <div className="flex items-center">
                    <Search className="h-5 w-5 mr-2" />
                    Track Order
                  </div>
                )}
              </Button>
            </div>
          </form>
        </motion.div>

        {/* Error Message */}
        {error && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-red-50 border-2 border-red-200 rounded-xl p-6 mb-8"
          >
            <div className="flex items-start">
              <XCircle className="h-6 w-6 text-red-600 mr-3 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-red-800 font-semibold mb-1">Order Not Found</p>
                <p className="text-red-700">{error}</p>
              </div>
            </div>
          </motion.div>
        )}

        {/* Order Details */}
        {order && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-6"
          >
            {/* Order Status Card */}
            <div className="bg-white rounded-2xl p-8 shadow-lg border border-[var(--nude)]">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
                <div className="flex items-center mb-4 md:mb-0">
                  <div className={`p-4 rounded-2xl ${statusConfig[order.status].bgColor} ${statusConfig[order.status].borderColor} border-2 mr-4`}>
                    {getStatusIcon(order.status)}
                  </div>
                  <div>
                    <h3 className={`text-2xl font-bold ${statusConfig[order.status].color} mb-1`}>
                      {statusConfig[order.status].label}
                    </h3>
                    <p className="text-gray-600">{statusConfig[order.status].description}</p>
                  </div>
                </div>
                <div className="text-left md:text-right">
                  <p className="text-sm text-gray-500 mb-1">Order ID</p>
                  <p className="font-mono text-lg font-bold text-gray-900 bg-white px-4 py-2 rounded-lg inline-block">
                    {order.id.substring(0, 8).toUpperCase()}...
                  </p>
                </div>
              </div>

              {/* Status Timeline */}
              {order.status !== "cancelled" && (
                <div className="border-t border-gray-200 pt-8">
                  <h4 className="text-lg font-semibold mb-6 text-gray-900">Order Progress</h4>
                  <div className="relative flex items-start justify-between px-2">
                    {getStatusTimeline(order.status)}
                  </div>
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Customer Information */}
              <div className="lg:col-span-2 space-y-6">
                <div className="bg-white rounded-2xl p-6 shadow-md border border-gray-100">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 bg-[var(--gold)]/10 rounded-lg flex items-center justify-center">
                      <MapPin className="w-5 h-5 text-[var(--gold)]" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900">Shipping Information</h3>
                  </div>
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-sm font-semibold text-gray-600">N</span>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500 mb-1">Full Name</p>
                        <p className="font-semibold text-gray-900">{order.customer_name}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Mail className="w-5 h-5 text-gray-400 flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="text-sm text-gray-500 mb-1">Email</p>
                        <p className="font-semibold text-gray-900">{order.email}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Phone className="w-5 h-5 text-gray-400 flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="text-sm text-gray-500 mb-1">Phone</p>
                        <p className="font-semibold text-gray-900">{order.phone}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <MapPin className="w-5 h-5 text-gray-400 flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="text-sm text-gray-500 mb-1">Address</p>
                        <p className="font-semibold text-gray-900">{order.address}</p>
                        {(order.city || order.postal_code) && (
                          <p className="text-gray-600 mt-1">
                            {order.city}{order.postal_code ? `, ${order.postal_code}` : ''}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Order Items */}
                <div className="bg-white rounded-2xl p-6 shadow-md border border-gray-100">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                      <Package className="w-5 h-5 text-blue-600" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900">Order Items</h3>
                  </div>
                  <div className="space-y-4">
                    {order.items && order.items.length > 0 ? (
                      order.items.map((item, index) => (
                        <div 
                          key={index} 
                          className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl border border-gray-100"
                        >
                          <div className="w-16 h-16 bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg flex items-center justify-center flex-shrink-0">
                            <Package className="w-6 h-6 text-gray-400" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="font-semibold text-gray-900 line-clamp-2">
                              {item.product_name || item.productName || item.name || `Product ${index + 1}`}
                            </p>
                            <p className="text-sm text-gray-600 mt-1">
                              Quantity: {item.quantity} × Rs. {item.price.toLocaleString()}
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="font-bold text-lg text-[var(--gold)]">
                              Rs. {(item.price * item.quantity).toLocaleString()}
                            </p>
                          </div>
                        </div>
                      ))
                    ) : (
                      <p className="text-gray-500 text-center py-4">No items found</p>
                    )}
                  </div>
                </div>
              </div>

              {/* Order Summary */}
              <div className="lg:col-span-1">
                <div className="bg-white rounded-2xl p-6 shadow-md border border-gray-100 sticky top-4">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                      <CreditCard className="w-5 h-5 text-green-600" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900">Order Summary</h3>
                  </div>
                  
                  <div className="space-y-4 mb-6 pb-6 border-b border-gray-200">
                    <div className="flex items-center gap-3 text-sm text-gray-600">
                      <Calendar className="w-4 h-4" />
                      <span>Order Date</span>
                      <span className="ml-auto font-semibold text-gray-900">
                        {new Date(order.created_at).toLocaleDateString('en-US', { 
                          year: 'numeric', 
                          month: 'short', 
                          day: 'numeric' 
                        })}
                      </span>
                    </div>
                    <div className="flex items-center gap-3 text-sm text-gray-600">
                      <Package className="w-4 h-4" />
                      <span>Total Items</span>
                      <span className="ml-auto font-semibold text-gray-900">{order.items?.length || 0}</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm text-gray-600">
                      <CreditCard className="w-4 h-4" />
                      <span>Payment Method</span>
                      <span className="ml-auto font-semibold text-gray-900">Cash on Delivery</span>
                    </div>
                  </div>

                  <div className="space-y-3 mb-6 pb-6 border-b border-gray-200">
                    <div className="flex justify-between text-gray-700">
                      <span>Subtotal</span>
                      <span className="font-semibold">Rs. {order.total_amount.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-sm text-gray-500">
                      <span>Shipping</span>
                      <span>Included</span>
                    </div>
                  </div>

                  <div className="flex justify-between items-center mb-6 pb-6 border-b border-gray-200">
                    <span className="text-xl font-bold text-gray-900">Total</span>
                    <span className="text-2xl font-bold text-[var(--gold)]">
                      Rs. {order.total_amount.toLocaleString()}
                    </span>
                  </div>

                  <div className="space-y-3 pt-4">
                    <div className="flex items-start gap-2 text-xs text-gray-600">
                      <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                      <span>Order confirmation sent to your email</span>
                    </div>
                    <div className="flex items-start gap-2 text-xs text-gray-600">
                      <Truck className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                      <span>Track your shipment in real-time</span>
                    </div>
                  </div>

                  <Link href="/collection" className="block mt-6">
                    <Button variant="outline" className="w-full">
                      Continue Shopping
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </div>

      <Footer />
    </div>
  )
}

function TrackOrderFallback() {
  return (
    <div className="min-h-screen bg-white flex items-center justify-center">
      <div className="animate-spin rounded-full h-12 w-12 border-2 border-[var(--gold)] border-t-transparent" />
    </div>
  )
}

export default function TrackOrderPage() {
  return (
    <Suspense fallback={<TrackOrderFallback />}>
      <TrackOrderContent />
    </Suspense>
  )
}
