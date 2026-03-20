"use client"

import { useState, useMemo } from "react"
import { motion } from "framer-motion"
import { useRealtimeData } from "@/hooks/useRealtimeData"
import {
  FileText,
  Download,
  Calendar,
  Filter,
  TrendingUp,
  TrendingDown,
  DollarSign,
  ShoppingBag,
  Users,
  Eye,
  BarChart3,
  PieChart,
  RefreshCw
} from "lucide-react"
import { Button } from "@/components/ui/button"
import toast from "react-hot-toast"
import {
  BarChart,
  Bar,
  Line,
  PieChart as RechartsPieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ComposedChart
} from "recharts"

const CATEGORY_COLORS: Record<string, string> = {
  skincare: "#8884d8",
  makeup: "#82ca9d",
  haircare: "#ffc658",
  fragrance: "#D4AF37",
  accessories: "#ff7300",
  women: "#8884d8",
  men: "#82ca9d",
  kids: "#ffc658",
}

function getCategoryColor(category: string): string {
  const key = (category || "").toLowerCase()
  return CATEGORY_COLORS[key] ?? "#8884d8"
}

function getDateRangeStart(dateRange: string): Date {
  const now = new Date()
  const start = new Date(now)
  switch (dateRange) {
    case "7d":
      start.setDate(now.getDate() - 7)
      break
    case "30d":
      start.setDate(now.getDate() - 30)
      break
    case "90d":
      start.setDate(now.getDate() - 90)
      break
    case "1y":
      start.setFullYear(now.getFullYear() - 1)
      break
    default:
      start.setDate(now.getDate() - 30)
  }
  return start
}

export default function ReportsPage() {
  const { data, loading, refreshData } = useRealtimeData()
  const [reportType, setReportType] = useState("sales")
  const [dateRange, setDateRange] = useState("30d")

  const rangeStart = useMemo(() => getDateRangeStart(dateRange), [dateRange])

  const ordersInRange = useMemo(() => {
    const orders = (data.orders || []) as any[]
    return orders.filter((order) => {
      const d = new Date(order.created_at || order.order_date || order.orderDate || 0)
      return d >= rangeStart
    })
  }, [data.orders, rangeStart])

  const salesReportData = useMemo(() => {
    const buckets: { name: string; revenue: number; orders: number; customers: number; avgOrder: number }[] = []
    if (dateRange === "7d") {
      for (let i = 6; i >= 0; i--) {
        const d = new Date()
        d.setDate(d.getDate() - i)
        const dayStart = new Date(d.getFullYear(), d.getMonth(), d.getDate())
        const dayEnd = new Date(dayStart)
        dayEnd.setDate(dayEnd.getDate() + 1)
        const periodOrders = ordersInRange.filter((order: any) => {
          const orderDate = new Date(order.created_at || order.order_date || order.orderDate || 0)
          return orderDate >= dayStart && orderDate < dayEnd
        })
        const revenue = periodOrders.reduce((sum: number, o: any) => sum + (o.total || 0), 0)
        const customers = new Set(periodOrders.map((o: any) => o.customer?.email || o.customer?.id || "")).size
        buckets.push({
          name: dayStart.toLocaleDateString("en-US", { weekday: "short" }),
          revenue,
          orders: periodOrders.length,
          customers,
          avgOrder: periodOrders.length ? revenue / periodOrders.length : 0,
        })
      }
    } else {
      const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
      const now = new Date()
      const numMonths = dateRange === "30d" ? 1 : dateRange === "90d" ? 3 : 12
      for (let i = numMonths - 1; i >= 0; i--) {
        const d = new Date(now.getFullYear(), now.getMonth() - i, 1)
        const monthStart = new Date(d.getFullYear(), d.getMonth(), 1)
        const monthEnd = new Date(d.getFullYear(), d.getMonth() + 1, 1)
        const periodOrders = ordersInRange.filter((order: any) => {
          const orderDate = new Date(order.created_at || order.order_date || order.orderDate || 0)
          return orderDate >= monthStart && orderDate < monthEnd
        })
        const revenue = periodOrders.reduce((sum: number, o: any) => sum + (o.total || 0), 0)
        const customers = new Set(periodOrders.map((o: any) => o.customer?.email || o.customer?.id || "")).size
        buckets.push({
          name: months[d.getMonth()],
          revenue,
          orders: periodOrders.length,
          customers,
          avgOrder: periodOrders.length ? revenue / periodOrders.length : 0,
        })
      }
      if (buckets.length === 0) {
        buckets.push({ name: months[now.getMonth()], revenue: 0, orders: 0, customers: 0, avgOrder: 0 })
      }
    }
    return buckets
  }, [ordersInRange, dateRange])

  const salesMetrics = useMemo(() => {
    const totalRevenue = ordersInRange.reduce((sum: number, o: any) => sum + (o.total || 0), 0)
    const totalOrders = ordersInRange.length
    const uniqueCustomers = new Set(ordersInRange.map((o: any) => o.customer?.email || o.customer?.id || "")).size
    const avgOrder = totalOrders ? totalRevenue / totalOrders : 0
    return { totalRevenue, totalOrders, uniqueCustomers, avgOrder }
  }, [ordersInRange])

  const productPerformanceData = useMemo(() => {
    const productMap = new Map<string, { name: string; sales: number; revenue: number }>()
    ordersInRange.forEach((order: any) => {
      const items = order.items || []
      items.forEach((item: any) => {
        const name = item.product_name || item.productName || item.name || "Unknown"
        const qty = Number(item.quantity) || 1
        const price = Number(item.price) || 0
        const rev = qty * price
        const existing = productMap.get(name)
        if (existing) {
          existing.sales += qty
          existing.revenue += rev
        } else {
          productMap.set(name, { name, sales: qty, revenue: rev })
        }
      })
    })
    const sorted = Array.from(productMap.values())
      .sort((a, b) => b.revenue - a.revenue)
      .slice(0, 10)
      .map((p, i, arr) => {
        const prev = arr[i - 1]
        const growth = prev && prev.revenue > 0 ? ((p.revenue - prev.revenue) / prev.revenue) * 100 : 0
        return { ...p, growth: Math.round(growth * 10) / 10 }
      })
    if (sorted.length === 0) {
      const products = (data.products || []) as any[]
      return products.slice(0, 5).map((p: any) => ({
        name: p.name,
        sales: 0,
        revenue: 0,
        growth: 0,
      }))
    }
    return sorted
  }, [ordersInRange, data.products])

  const categoryData = useMemo(() => {
    const list = (data.analytics?.categoryData || []) as { name: string; value: number; color?: string }[]
    if (list.length > 0) {
      return list.map((c) => ({
        ...c,
        color: c.color ?? getCategoryColor(c.name),
      }))
    }
    const products = (data.products || []) as any[]
    const countByCategory: Record<string, number> = {}
    products.forEach((p: any) => {
      const cat = (p.category || "Other").toString()
      countByCategory[cat] = (countByCategory[cat] || 0) + 1
    })
    return Object.entries(countByCategory).map(([name, value]) => ({
      name: name.charAt(0).toUpperCase() + name.slice(1),
      value,
      color: getCategoryColor(name),
    }))
  }, [data.analytics?.categoryData, data.products])

  const customerSegmentData = useMemo(() => {
    const customers = (data.customers || []) as any[]
    const orders = (data.orders || []) as any[]
    const orderCountByEmail = new Map<string, number>()
    orders.forEach((order: any) => {
      const key = order.customer?.email || order.customer?.id || ""
      if (key) orderCountByEmail.set(key, (orderCountByEmail.get(key) || 0) + 1)
    })
    let newCount = 0
    let returningCount = 0
    let vipCount = 0
    if (customers.length > 0) {
      customers.forEach((c: any) => {
        const count = c.total_orders ?? orderCountByEmail.get(c.email || c.id) ?? 0
        if (count <= 1) newCount++
        else if (count < 10) returningCount++
        else vipCount++
      })
    } else {
      orderCountByEmail.forEach((count) => {
        if (count <= 1) newCount++
        else if (count < 10) returningCount++
        else vipCount++
      })
    }
    const total = newCount + returningCount + vipCount || 1
    return [
      { name: "New Customers", value: Math.round((newCount / total) * 100), color: "#8884d8" },
      { name: "Returning Customers", value: Math.round((returningCount / total) * 100), color: "#82ca9d" },
      { name: "VIP Customers", value: Math.round((vipCount / total) * 100), color: "#ffc658" },
    ]
  }, [data.customers, data.orders])

  const customerMetrics = useMemo(() => {
    const customers = (data.customers || []) as any[]
    const orders = (data.orders || []) as any[]
    const orderCountByEmail = new Map<string, number>()
    orders.forEach((order: any) => {
      const key = order.customer?.email || order.customer?.id || ""
      if (key) orderCountByEmail.set(key, (orderCountByEmail.get(key) || 0) + 1)
    })
    const totalCustomers = customers.length || orderCountByEmail.size
    let activeCount = 0
    let vipCount = 0
    if (customers.length > 0) {
      customers.forEach((c: any) => {
        const count = c.total_orders ?? orderCountByEmail.get(c.email || c.id) ?? 0
        if (count >= 1) activeCount++
        if (count >= 10) vipCount++
      })
    } else {
      orderCountByEmail.forEach((count) => {
        if (count >= 1) activeCount++
        if (count >= 10) vipCount++
      })
    }
    return { totalCustomers, activeCustomers: activeCount, vipCustomers: vipCount }
  }, [data.customers, data.orders])

  const inventoryMetrics = useMemo(() => {
    const products = (data.products || []) as any[]
    const inStock = products.filter((p: any) => p.in_stock !== false).length
    const outOfStock = products.filter((p: any) => p.in_stock === false).length
    const lowStock = 0
    return {
      totalProducts: products.length,
      inStock,
      outOfStock,
      lowStock,
    }
  }, [data.products])

  const reportTypes = [
    { id: "sales", name: "Sales Report", icon: DollarSign, description: "Revenue and sales performance" },
    { id: "products", name: "Product Performance", icon: BarChart3, description: "Top performing products" },
    { id: "customers", name: "Customer Analysis", icon: Users, description: "Customer insights and behavior" },
    { id: "inventory", name: "Inventory Report", icon: FileText, description: "Stock levels and turnover" },
  ]

  const handleRefresh = () => {
    refreshData()
  }

  const handleExport = () => {
    const dataToExport = {
      reportType,
      dateRange,
      timestamp: new Date().toISOString(),
      data:
        reportType === "sales"
          ? { metrics: salesMetrics, chart: salesReportData }
          : reportType === "products"
            ? productPerformanceData
            : reportType === "customers"
              ? { segments: customerSegmentData, metrics: customerMetrics }
              : reportType === "inventory"
                ? { metrics: inventoryMetrics, byCategory: categoryData }
                : categoryData,
    }

    const blob = new Blob([JSON.stringify(dataToExport, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${reportType}-report-${new Date().toISOString().split('T')[0]}.json`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
    
    toast.success("Report exported successfully!")
  }

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-PK", {
      style: "currency",
      currency: "PKR",
    }).format(price)
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-2 border-[#D4AF37]/30 border-t-[#D4AF37]"></div>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Reports & Analytics</h1>
          <p className="text-gray-600">Generate detailed reports from your store data</p>
        </div>
        <div className="flex space-x-3 mt-4 sm:mt-0">
          <Button variant="outline" onClick={handleRefresh} disabled={loading}>
            <RefreshCw className="w-4 h-4 mr-2" />
            Refresh
          </Button>
          <Button onClick={handleExport} className="bg-[#D4AF37] hover:bg-[#B8962E] text-white">
            <Download className="w-4 h-4 mr-2" />
            Export Report
          </Button>
        </div>
      </div>

      {/* Report Type Selector */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {reportTypes.map((type) => (
          <motion.button
            key={type.id}
            onClick={() => setReportType(type.id)}
            className={`p-6 rounded-2xl border-2 transition-all ${
              reportType === type.id
                ? 'border-[#D4AF37] bg-[#D4AF37]/10'
                : 'border-gray-200 bg-white hover:border-gray-300'
            }`}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <div className="flex items-center mb-3">
              <div className={`p-2 rounded-lg ${
                reportType === type.id ? 'bg-[#D4AF37]/20' : 'bg-gray-100'
              }`}>
                <type.icon className={`w-6 h-6 ${
                  reportType === type.id ? 'text-[#B8962E]' : 'text-gray-600'
                }`} />
              </div>
            </div>
            <h3 className={`text-lg font-semibold mb-2 ${
              reportType === type.id ? 'text-[#B8962E]' : 'text-gray-900'
            }`}>
              {type.name}
            </h3>
            <p className={`text-sm ${
              reportType === type.id ? 'text-[#B8962E]/80' : 'text-gray-600'
            }`}>
              {type.description}
            </p>
          </motion.button>
        ))}
      </div>

      {/* Date Range and Filters */}
      <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center space-x-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Date Range</label>
              <select
                value={dateRange}
                onChange={(e) => setDateRange(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#D4AF37] focus:border-[#D4AF37]"
              >
                <option value="7d">Last 7 days</option>
                <option value="30d">Last 30 days</option>
                <option value="90d">Last 90 days</option>
                <option value="1y">Last year</option>
                <option value="custom">Custom range</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Report Format</label>
              <select className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#D4AF37] focus:border-[#D4AF37]">
                <option value="pdf">PDF</option>
                <option value="excel">Excel</option>
                <option value="csv">CSV</option>
              </select>
            </div>
          </div>
          <div className="flex space-x-2">
            <Button variant="outline">
              <Filter className="w-4 h-4 mr-2" />
              More Filters
            </Button>
            <Button variant="outline">
              <Calendar className="w-4 h-4 mr-2" />
              Schedule Report
            </Button>
          </div>
        </div>
      </div>

      {/* Sales Report */}
      {reportType === "sales" && (
        <div className="space-y-8">
          {/* Key Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Revenue</p>
                  <p className="text-2xl font-bold text-gray-900">{formatPrice(salesMetrics.totalRevenue)}</p>
                </div>
                <DollarSign className="w-8 h-8 text-green-600" />
              </div>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Orders</p>
                  <p className="text-2xl font-bold text-gray-900">{salesMetrics.totalOrders}</p>
                </div>
                <ShoppingBag className="w-8 h-8 text-blue-600" />
              </div>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Average Order Value</p>
                  <p className="text-2xl font-bold text-gray-900">{formatPrice(salesMetrics.avgOrder)}</p>
                </div>
                <BarChart3 className="w-8 h-8 text-[#B8962E]" />
              </div>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Unique Customers</p>
                  <p className="text-2xl font-bold text-gray-900">{salesMetrics.uniqueCustomers}</p>
                </div>
                <Users className="w-8 h-8 text-orange-600" />
              </div>
            </div>
          </div>

          {/* Sales Chart */}
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
            <h3 className="text-lg font-semibold text-gray-900 mb-6">Sales Performance Over Time</h3>
            <ResponsiveContainer width="100%" height={400}>
              <ComposedChart data={salesReportData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis yAxisId="left" />
                <YAxis yAxisId="right" orientation="right" />
                <Tooltip />
                <Legend />
                <Bar yAxisId="left" dataKey="revenue" fill="#E0BC5C" name="Revenue (Rs.)" />
                <Line yAxisId="right" type="monotone" dataKey="orders" stroke="#E8CC7A" strokeWidth={2} name="Orders" />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* Product Performance Report */}
      {reportType === "products" && (
        <div className="space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Top Products Table */}
            <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900 mb-6">Top Performing Products</h3>
              <div className="space-y-4">
                {(productPerformanceData.length ? productPerformanceData : []).map((product, index) => (
                  <div key={`${product.name}-${index}`} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-[#D4AF37]/20 rounded-lg flex items-center justify-center text-[#B8962E] font-bold text-sm">
                        {index + 1}
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{product.name}</p>
                        <p className="text-sm text-gray-500">{product.sales} units sold</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-gray-900">{formatPrice(product.revenue)}</p>
                      <div className="flex items-center justify-end">
                        {product.growth > 0 ? (
                          <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
                        ) : product.growth < 0 ? (
                          <TrendingDown className="w-4 h-4 text-red-500 mr-1" />
                        ) : null}
                        <span className={`text-sm ${product.growth > 0 ? "text-green-600" : product.growth < 0 ? "text-red-600" : "text-gray-500"}`}>
                          {product.growth > 0 ? "+" : ""}{product.growth}%
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Category Distribution */}
            <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900 mb-6">Products by Category</h3>
              <ResponsiveContainer width="100%" height={300}>
                <RechartsPieChart>
                  <Pie
                    data={categoryData.length ? categoryData : [{ name: "No data", value: 1, color: "#ccc" }]}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {(categoryData.length ? categoryData : [{ color: "#ccc" }]).map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </RechartsPieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}

      {/* Customer Analysis Report */}
      {reportType === "customers" && (
        <div className="space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Customer Segments */}
            <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900 mb-6">Customer Segments (%)</h3>
              <ResponsiveContainer width="100%" height={300}>
                <RechartsPieChart>
                  <Pie
                    data={customerSegmentData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {customerSegmentData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </RechartsPieChart>
              </ResponsiveContainer>
            </div>

            {/* Customer Metrics */}
            <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900 mb-6">Customer Metrics</h3>
              <div className="space-y-6">
                <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg">
                  <div>
                    <p className="text-sm font-medium text-blue-900">Total Customers</p>
                    <p className="text-2xl font-bold text-blue-900">{customerMetrics.totalCustomers}</p>
                  </div>
                  <Users className="w-8 h-8 text-blue-600" />
                </div>
                <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg">
                  <div>
                    <p className="text-sm font-medium text-green-900">Active Customers</p>
                    <p className="text-2xl font-bold text-green-900">{customerMetrics.activeCustomers}</p>
                  </div>
                  <Eye className="w-8 h-8 text-green-600" />
                </div>
                <div className="flex items-center justify-between p-4 bg-[#D4AF37]/10 rounded-lg">
                  <div>
                    <p className="text-sm font-medium text-[#B8962E]">VIP Customers (10+ orders)</p>
                    <p className="text-2xl font-bold text-[#B8962E]">{customerMetrics.vipCustomers}</p>
                  </div>
                  <BarChart3 className="w-8 h-8 text-[#B8962E]" />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Inventory Report */}
      {reportType === "inventory" && (
        <div className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Products</p>
                  <p className="text-2xl font-bold text-gray-900">{inventoryMetrics.totalProducts}</p>
                </div>
                <FileText className="w-8 h-8 text-blue-600" />
              </div>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">In Stock</p>
                  <p className="text-2xl font-bold text-gray-900">{inventoryMetrics.inStock}</p>
                </div>
                <BarChart3 className="w-8 h-8 text-green-600" />
              </div>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Out of Stock</p>
                  <p className="text-2xl font-bold text-gray-900">{inventoryMetrics.outOfStock}</p>
                </div>
                <TrendingDown className="w-8 h-8 text-yellow-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
            <h3 className="text-lg font-semibold text-gray-900 mb-6">Products by Category</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={categoryData.length ? categoryData : [{ name: "No data", value: 0 }]}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="value" fill="#D4AF37" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}
    </div>
  )
}
