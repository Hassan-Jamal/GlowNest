"use client"

import { useState } from "react"
import { useRealtimeData } from "@/hooks/useRealtimeData"
import { motion } from "framer-motion"
import { 
  BarChart3, 
  TrendingUp, 
  TrendingDown,
  DollarSign,
  ShoppingBag,
  Users,
  Eye,
  Calendar,
  Download,
  RefreshCw
} from "lucide-react"
import { Button } from "@/components/ui/button"
import toast from "react-hot-toast"
import { 
  LineChart, 
  Line, 
  AreaChart, 
  Area, 
  BarChart, 
  Bar, 
  PieChart, 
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

export default function AnalyticsPage() {
  const { data, loading, refreshData } = useRealtimeData()
  const [timeRange, setTimeRange] = useState("30d")

  // Mock data for charts
  const salesData = [
    { name: 'Jan', sales: 4000, orders: 24, visitors: 1200, conversion: 2.0 },
    { name: 'Feb', sales: 3000, orders: 13, visitors: 980, conversion: 1.3 },
    { name: 'Mar', sales: 5000, orders: 20, visitors: 1500, conversion: 1.3 },
    { name: 'Apr', sales: 4500, orders: 18, visitors: 1350, conversion: 1.3 },
    { name: 'May', sales: 6000, orders: 25, visitors: 1800, conversion: 1.4 },
    { name: 'Jun', sales: 5500, orders: 22, visitors: 1650, conversion: 1.3 },
    { name: 'Jul', sales: 7000, orders: 28, visitors: 2100, conversion: 1.3 },
    { name: 'Aug', sales: 6500, orders: 26, visitors: 1950, conversion: 1.3 },
  ]

  const categoryData = [
    { name: 'Skincare', value: 45, color: '#8884d8' },
    { name: 'Makeup', value: 30, color: '#82ca9d' },
    { name: 'Haircare', value: 15, color: '#ffc658' },
    { name: 'Fragrance', value: 10, color: '#D4AF37' },
    { name: 'Accessories', value: 10, color: '#ff7300' },
  ]

  const topProducts = [
    { name: 'Elegant Summer Dress', sales: 45, revenue: 202500, growth: 12.5 },
    { name: 'Classic Denim Jacket', sales: 38, revenue: 133000, growth: 8.2 },
    { name: 'Luxury Leather Handbag', sales: 32, revenue: 272000, growth: 15.3 },
    { name: 'Formal Business Suit', sales: 28, revenue: 336000, growth: 5.7 },
    { name: 'Trendy Sneakers', sales: 25, revenue: 80000, growth: 22.1 },
  ]

  const trafficData = [
    { name: 'Direct', value: 40, color: '#8884d8' },
    { name: 'Social Media', value: 25, color: '#82ca9d' },
    { name: 'Search', value: 20, color: '#ffc658' },
    { name: 'Email', value: 15, color: '#ff7300' },
  ]

  const realTimeData = [
    { time: '00:00', visitors: 120, sales: 2400 },
    { time: '04:00', visitors: 80, sales: 1600 },
    { time: '08:00', visitors: 200, sales: 4000 },
    { time: '12:00', visitors: 350, sales: 7000 },
    { time: '16:00', visitors: 280, sales: 5600 },
    { time: '20:00', visitors: 180, sales: 3600 },
  ]

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-PK", {
      style: "currency",
      currency: "PKR",
    }).format(price)
  }

  const kpiCards = [
    {
      title: 'Total Revenue',
      value: formatPrice(data.analytics.totalRevenue),
      change: '+12.5%',
      changeType: 'positive',
      icon: DollarSign,
      color: 'text-green-600',
      bgColor: 'bg-green-100'
    },
    {
      title: 'Total Orders',
      value: data.analytics.totalOrders.toString(),
      change: '+8.2%',
      changeType: 'positive',
      icon: ShoppingBag,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100'
    },
    {
      title: 'Conversion Rate',
      value: `${data.analytics.conversionRate}%`,
      change: '+0.5%',
      changeType: 'positive',
      icon: TrendingUp,
      color: 'text-[#B8962E]',
      bgColor: 'bg-[#D4AF37]/20'
    },
    {
      title: 'Average Order Value',
      value: formatPrice(data.analytics.averageOrderValue),
      change: '+5.3%',
      changeType: 'positive',
      icon: BarChart3,
      color: 'text-orange-600',
      bgColor: 'bg-orange-100'
    },
    {
      title: 'Total Customers',
      value: data.analytics.totalCustomers.toString(),
      change: '+15.7%',
      changeType: 'positive',
      icon: Users,
      color: 'text-indigo-600',
      bgColor: 'bg-indigo-100'
    },
    {
      title: 'Total Products',
      value: data.analytics.totalProducts.toString(),
      change: '+9.1%',
      changeType: 'positive',
      icon: Eye,
      color: 'text-[#B8962E]',
      bgColor: 'bg-[#D4AF37]/20'
    }
  ]

  const handleRefresh = () => {
    refreshData()
  }

  const handleExport = () => {
    const dataToExport = {
      analytics: data.analytics,
      timestamp: new Date().toISOString(),
      timeRange
    }

    const blob = new Blob([JSON.stringify(dataToExport, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `analytics-report-${new Date().toISOString().split('T')[0]}.json`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
    
    toast.success("Analytics exported successfully!")
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Analytics</h1>
          <p className="text-gray-600">Track your store performance and customer insights</p>
        </div>
        <div className="flex items-center space-x-3 mt-4 sm:mt-0">
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#D4AF37] focus:border-[#D4AF37]"
          >
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
            <option value="90d">Last 90 days</option>
            <option value="1y">Last year</option>
          </select>
          <Button variant="outline" onClick={handleRefresh} disabled={loading}>
            <RefreshCw className={`w-4 h-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
            Refresh
          </Button>
          <Button className="bg-[#D4AF37] hover:bg-[#B8962E] text-white">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6">
        {kpiCards.map((kpi, index) => (
          <motion.div
            key={kpi.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{kpi.title}</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{kpi.value}</p>
                <div className="flex items-center mt-2">
                  {kpi.changeType === 'positive' ? (
                    <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
                  ) : (
                    <TrendingDown className="w-4 h-4 text-red-500 mr-1" />
                  )}
                  <span className={`text-sm font-medium ${
                    kpi.changeType === 'positive' ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {kpi.change}
                  </span>
                  <span className="text-sm text-gray-500 ml-1">vs last period</span>
                </div>
              </div>
              <div className={`p-3 rounded-xl ${kpi.bgColor}`}>
                <kpi.icon className={`w-6 h-6 ${kpi.color}`} />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Main Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Sales Overview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100"
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Sales Overview</h3>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
              <span className="text-sm text-gray-600">Revenue</span>
              <div className="w-3 h-3 bg-green-500 rounded-full ml-4"></div>
              <span className="text-sm text-gray-600">Orders</span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <ComposedChart data={data.analytics.salesData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis yAxisId="left" />
              <YAxis yAxisId="right" orientation="right" />
              <Tooltip />
              <Legend />
              <Bar yAxisId="left" dataKey="sales" fill="#8884d8" name="Revenue (Rs.)" />
              <Line yAxisId="right" type="monotone" dataKey="orders" stroke="#82ca9d" strokeWidth={2} name="Orders" />
            </ComposedChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Category Distribution */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100"
        >
          <h3 className="text-lg font-semibold text-gray-900 mb-6">Sales by Category</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={data.analytics.categoryData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={5}
                dataKey="value"
              >
                {(data.analytics.categoryData?.length ? data.analytics.categoryData : categoryData).map((entry: { color?: string }, index: number) => (
                  <Cell key={`cell-${index}`} fill={entry.color || '#8884d8'} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Secondary Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Real-time Traffic */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100"
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Real-time Traffic</h3>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-sm text-gray-600">Live</span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={realTimeData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="time" />
              <YAxis />
              <Tooltip />
              <Area type="monotone" dataKey="visitors" stackId="1" stroke="#8884d8" fill="#8884d8" fillOpacity={0.6} name="Visitors" />
              <Area type="monotone" dataKey="sales" stackId="2" stroke="#82ca9d" fill="#82ca9d" fillOpacity={0.6} name="Sales (Rs.)" />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Traffic Sources */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100"
        >
          <h3 className="text-lg font-semibold text-gray-900 mb-6">Traffic Sources</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={trafficData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={5}
                dataKey="value"
              >
                {trafficData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Top Products Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100"
      >
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-900">Top Performing Products</h3>
          <Button variant="outline" size="sm">View All</Button>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Product
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Sales
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Revenue
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Growth
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Trend
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {data.analytics.topProducts.map((product, index) => (
                <tr key={index} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-[#D4AF37]/20 rounded-lg flex items-center justify-center text-[#B8962E] font-bold text-sm mr-3">
                        {index + 1}
                      </div>
                      <div className="text-sm font-medium text-gray-900">{product.name}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {product.sales} units
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900">
                    Rs. {product.revenue.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      product.growth > 0 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                    }`}>
                      {product.growth > 0 ? '+' : ''}{product.growth}%
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {product.growth > 0 ? (
                      <TrendingUp className="w-4 h-4 text-green-500" />
                    ) : (
                      <TrendingDown className="w-4 h-4 text-red-500" />
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>

      {/* Conversion Funnel */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100"
      >
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Conversion Funnel</h3>
        <div className="space-y-4">
          {[
            { step: 'Visitors', count: 12450, percentage: 100, color: 'bg-blue-500' },
            { step: 'Product Views', count: 4980, percentage: 40, color: 'bg-green-500' },
            { step: 'Add to Cart', count: 996, percentage: 8, color: 'bg-yellow-500' },
            { step: 'Checkout Started', count: 498, percentage: 4, color: 'bg-orange-500' },
            { step: 'Orders Completed', count: 398, percentage: 3.2, color: 'bg-red-500' },
          ].map((item, index) => (
            <div key={index} className="flex items-center space-x-4">
              <div className="w-24 text-sm font-medium text-gray-700">{item.step}</div>
              <div className="flex-1 bg-gray-200 rounded-full h-8 relative">
                <div 
                  className={`h-8 rounded-full ${item.color} transition-all duration-1000`}
                  style={{ width: `${item.percentage}%` }}
                ></div>
                <div className="absolute inset-0 flex items-center justify-center text-sm font-semibold text-white">
                  {item.count.toLocaleString()}
                </div>
              </div>
              <div className="w-16 text-sm font-medium text-gray-700 text-right">
                {item.percentage}%
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  )
}
