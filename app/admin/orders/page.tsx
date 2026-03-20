"use client"

import { useState } from "react"
import { useRealtimeData } from "@/hooks/useRealtimeData"
import { motion } from "framer-motion"
import { 
  Search, 
  Filter,
  ShoppingBag,
  Clock,
  CheckCircle,
  Truck,
  XCircle,
  MoreVertical,
  Eye,
  Edit,
  Download,
  Calendar,
  User,
  MapPin,
  Phone,
  Mail
} from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import toast from "react-hot-toast"

export default function OrdersPage() {
  const { data, loading, updateOrderStatus } = useRealtimeData()
  const [searchTerm, setSearchTerm] = useState("")
  const [filterStatus, setFilterStatus] = useState("all")
  const [selectedOrder, setSelectedOrder] = useState<any>(null)

  const orders = data.orders

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      pending: { color: "bg-yellow-100 text-yellow-800", icon: Clock },
      processing: { color: "bg-blue-100 text-blue-800", icon: ShoppingBag },
      shipped: { color: "bg-purple-100 text-purple-800", icon: Truck },
      completed: { color: "bg-green-100 text-green-800", icon: CheckCircle },
      cancelled: { color: "bg-red-100 text-red-800", icon: XCircle }
    }
    
    const config = statusConfig[status as keyof typeof statusConfig] || statusConfig.pending
    const Icon = config.icon
    
    return (
      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${config.color}`}>
        <Icon className="w-3 h-3 mr-1" />
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    )
  }

  const formatDate = (dateString: string | null) => {
    if (!dateString) return "Not set"
    return new Date(dateString).toLocaleDateString("en-PK", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    })
  }

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-PK", {
      style: "currency",
      currency: "PKR",
    }).format(price)
  }

  const handleExport = () => {
    const dataToExport = {
      orders: orders.map(order => ({
        id: order.id,
        customer: order.customer,
        total: order.total,
        status: order.status,
        paymentMethod: order.paymentMethod,
        orderDate: order.orderDate || order.created_at,
        items: order.items
      })),
      timestamp: new Date().toISOString()
    }

    const blob = new Blob([JSON.stringify(dataToExport, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `orders-export-${new Date().toISOString().split('T')[0]}.json`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
    
    toast.success("Orders exported successfully!")
  }

  const filteredOrders = orders.filter((order) => {
    const customer = order.customer || {}
    const matchesSearch = order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         customer.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         customer.email?.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = filterStatus === "all" || order.status === filterStatus
    
    return matchesSearch && matchesStatus
  })

  const orderStats = {
    total: orders.length,
    pending: orders.filter(o => o.status === "pending").length,
    processing: orders.filter(o => o.status === "processing").length,
    shipped: orders.filter(o => o.status === "shipped").length,
    completed: orders.filter(o => o.status === "completed").length,
    totalRevenue: orders.reduce((sum, order) => sum + order.total, 0)
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[var(--gold)]"></div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Orders</h1>
          <p className="text-gray-600">Manage customer orders and track fulfillment</p>
        </div>
        <div className="flex space-x-3 mt-4 sm:mt-0">
          <Button onClick={handleExport} variant="outline" className="flex items-center">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
          <Link href="/admin/orders/new">
            <Button className="bg-[var(--gold)] hover:bg-[var(--gold)]/90 text-white focus:ring-2 focus:ring-[var(--gold)] focus:ring-offset-2">
              <Calendar className="w-4 h-4 mr-2" />
              New Order
            </Button>
          </Link>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
        <div className="bg-white p-4 rounded-2xl shadow-lg border border-[var(--nude)]">
          <div className="flex items-center">
            <div className="p-2 bg-[var(--gold)]/10 rounded-lg">
              <ShoppingBag className="h-5 w-5 text-[var(--gold)]" />
            </div>
            <div className="ml-3">
              <p className="text-xs font-medium text-gray-600">Total Orders</p>
              <p className="text-lg font-bold text-gray-900">{orderStats.total}</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white p-4 rounded-2xl shadow-lg border border-[var(--nude)]">
          <div className="flex items-center">
            <div className="p-2 bg-amber-100 rounded-lg">
              <Clock className="h-5 w-5 text-amber-600" />
            </div>
            <div className="ml-3">
              <p className="text-xs font-medium text-gray-600">Pending</p>
              <p className="text-lg font-bold text-gray-900">{orderStats.pending}</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white p-4 rounded-2xl shadow-lg border border-[var(--nude)]">
          <div className="flex items-center">
            <div className="p-2 bg-[var(--gold)]/10 rounded-lg">
              <ShoppingBag className="h-5 w-5 text-[var(--gold)]" />
            </div>
            <div className="ml-3">
              <p className="text-xs font-medium text-gray-600">Processing</p>
              <p className="text-lg font-bold text-gray-900">{orderStats.processing}</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white p-4 rounded-2xl shadow-lg border border-[var(--nude)]">
          <div className="flex items-center">
            <div className="p-2 bg-[var(--gold)]/20 rounded-lg">
              <Truck className="h-5 w-5 text-[var(--gold)]" />
            </div>
            <div className="ml-3">
              <p className="text-xs font-medium text-gray-600">Shipped</p>
              <p className="text-lg font-bold text-gray-900">{orderStats.shipped}</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white p-4 rounded-2xl shadow-lg border border-[var(--nude)]">
          <div className="flex items-center">
            <div className="p-2 bg-green-100 rounded-lg">
              <CheckCircle className="h-5 w-5 text-green-600" />
            </div>
            <div className="ml-3">
              <p className="text-xs font-medium text-gray-600">Completed</p>
              <p className="text-lg font-bold text-gray-900">{orderStats.completed}</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white p-4 rounded-2xl shadow-lg border border-[var(--nude)]">
          <div className="flex items-center">
            <div className="p-2 bg-[var(--gold)]/10 rounded-lg">
              <ShoppingBag className="h-5 w-5 text-[var(--gold)]" />
            </div>
            <div className="ml-3">
              <p className="text-xs font-medium text-gray-600">Revenue</p>
              <p className="text-lg font-bold text-gray-900">{formatPrice(orderStats.totalRevenue)}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white p-6 rounded-2xl shadow-lg border border-[var(--nude)]">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Search</label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search orders..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[var(--gold)] focus:border-[var(--gold)]"
              />
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[var(--gold)] focus:border-[var(--gold)]"
            >
              <option value="all">All Status</option>
              <option value="pending">Pending</option>
              <option value="processing">Processing</option>
              <option value="shipped">Shipped</option>
              <option value="completed">Completed</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>
        </div>
      </div>

      {/* Orders Table */}
      <div className="bg-white rounded-2xl shadow-lg border border-[var(--nude)] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-[var(--muted)]">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Order ID
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Customer
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Items
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Total
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Date
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredOrders.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-6 py-12 text-center text-gray-500">
                    {searchTerm || filterStatus !== "all" 
                      ? "No orders match your filters" 
                      : "No orders found."}
                  </td>
                </tr>
              ) : (
                filteredOrders.map((order) => (
                  <motion.tr
                    key={order.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="hover:bg-gray-50"
                  >
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">{order.id}</div>
                      <div className="text-sm text-gray-500">{order.paymentMethod}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="w-10 h-10 bg-[var(--gold)] rounded-full flex items-center justify-center">
                          <span className="text-white text-sm font-semibold">
                            {(order.customer?.name || 'U').charAt(0)}
                          </span>
                        </div>
                        <div className="ml-3">
                          <div className="text-sm font-medium text-gray-900">{order.customer?.name || 'Unknown Customer'}</div>
                          <div className="text-sm text-gray-500">{order.customer?.email || 'No email'}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{order.items.length} item(s)</div>
                      <div className="text-sm text-gray-500">
                        {order.items.map(item => item.name).join(", ").substring(0, 50)}...
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900">
                      {formatPrice(order.total)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {getStatusBadge(order.status)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {formatDate(order.orderDate)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex space-x-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setSelectedOrder(order)}
                        >
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button variant="outline" size="sm">
                          <Edit className="h-4 w-4" />
                        </Button>
                      </div>
                    </td>
                  </motion.tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Order Details Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto border border-[var(--nude)]">
            <div className="p-6 border-b border-[var(--nude)]">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-900">Order Details - {selectedOrder.id}</h3>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setSelectedOrder(null)}
                >
                  <XCircle className="h-4 w-4" />
                </Button>
              </div>
            </div>
            
            <div className="p-6 space-y-6">
              {/* Customer Information */}
              <div>
                <h4 className="text-md font-semibold text-gray-900 mb-4">Customer Information</h4>
                <div className="bg-[var(--muted)] rounded-xl p-4 border border-[var(--nude)]">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-center">
                      <User className="h-5 w-5 text-[var(--gold)] mr-3" />
                      <div>
                        <p className="text-sm font-medium text-gray-900">{selectedOrder.customer?.name || 'Unknown Customer'}</p>
                        <p className="text-sm text-gray-500">Customer Name</p>
                      </div>
                    </div>
                    <div className="flex items-center">
                      <Mail className="h-5 w-5 text-[var(--gold)] mr-3" />
                      <div>
                        <p className="text-sm font-medium text-gray-900">{selectedOrder.customer?.email || 'No email'}</p>
                        <p className="text-sm text-gray-500">Email Address</p>
                      </div>
                    </div>
                    <div className="flex items-center">
                      <Phone className="h-5 w-5 text-[var(--gold)] mr-3" />
                      <div>
                        <p className="text-sm font-medium text-gray-900">{selectedOrder.customer?.phone || 'No phone'}</p>
                        <p className="text-sm text-gray-500">Phone Number</p>
                      </div>
                    </div>
                    <div className="flex items-center">
                      <MapPin className="h-5 w-5 text-[var(--gold)] mr-3" />
                      <div>
                        <p className="text-sm font-medium text-gray-900">{selectedOrder.customer?.address || 'No address'}</p>
                        <p className="text-sm text-gray-500">Delivery Address</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Order Items */}
              <div>
                <h4 className="text-md font-semibold text-gray-900 mb-4">Order Items</h4>
                <div className="space-y-3">
                  {selectedOrder.items.map((item: any, index: number) => (
                    <div key={index} className="flex items-center space-x-4 bg-[var(--muted)] rounded-xl p-4 border border-[var(--nude)]">
                      <img
                        src={item.image || "/placeholder.svg"}
                        alt={item.name}
                        className="w-16 h-16 rounded-lg object-cover"
                      />
                      <div className="flex-1">
                        <h5 className="text-sm font-medium text-gray-900">{item.name}</h5>
                        <p className="text-sm text-gray-500">Quantity: {item.quantity}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-semibold text-gray-900">{formatPrice(item.price)}</p>
                        <p className="text-sm text-gray-500">each</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Order Summary */}
              <div>
                <h4 className="text-md font-semibold text-gray-900 mb-4">Order Summary</h4>
                <div className="bg-[var(--muted)] rounded-xl p-4 border border-[var(--nude)]">
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Subtotal:</span>
                      <span className="text-sm font-medium text-gray-900">{formatPrice(selectedOrder.total)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Shipping:</span>
                      <span className="text-sm font-medium text-gray-900">Free</span>
                    </div>
                    <div className="flex justify-between border-t border-gray-200 pt-2">
                      <span className="text-sm font-semibold text-gray-900">Total:</span>
                      <span className="text-sm font-semibold text-gray-900">{formatPrice(selectedOrder.total)}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Order Timeline */}
              <div>
                <h4 className="text-md font-semibold text-gray-900 mb-4">Order Timeline</h4>
                <div className="space-y-3">
                  <div className="flex items-center">
                    <div className="w-3 h-3 bg-[var(--gold)] rounded-full mr-3"></div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">Order Placed</p>
                      <p className="text-sm text-gray-500">{formatDate(selectedOrder.orderDate)}</p>
                    </div>
                  </div>
                  {selectedOrder.shippingDate && (
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-[var(--gold)] rounded-full mr-3"></div>
                      <div>
                        <p className="text-sm font-medium text-gray-900">Order Shipped</p>
                        <p className="text-sm text-gray-500">{formatDate(selectedOrder.shippingDate)}</p>
                        {selectedOrder.trackingNumber && (
                          <p className="text-sm text-[var(--gold)]">Tracking: {selectedOrder.trackingNumber}</p>
                        )}
                      </div>
                    </div>
                  )}
                  {selectedOrder.deliveryDate && (
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-[var(--gold)] rounded-full mr-3"></div>
                      <div>
                        <p className="text-sm font-medium text-gray-900">Order Delivered</p>
                        <p className="text-sm text-gray-500">{formatDate(selectedOrder.deliveryDate)}</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
            
            <div className="p-6 border-t border-[var(--nude)] flex justify-end space-x-3">
              <Button variant="outline" onClick={() => setSelectedOrder(null)}>
                Close
              </Button>
              <Button className="bg-[var(--gold)] hover:bg-[var(--gold)]/90 text-white focus:ring-2 focus:ring-[var(--gold)] focus:ring-offset-2">
                Update Status
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}