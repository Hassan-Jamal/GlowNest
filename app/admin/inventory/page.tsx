"use client"

import { useState } from "react"
import { useRealtimeData } from "@/hooks/useRealtimeData"
import { motion } from "framer-motion"
import { 
  Search, 
  Filter,
  Package,
  AlertTriangle,
  CheckCircle,
  TrendingUp,
  TrendingDown,
  Plus,
  Edit,
  Eye,
  BarChart3,
  ShoppingCart,
  DollarSign
} from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import toast from "react-hot-toast"

export default function InventoryPage() {
  const { data, loading } = useRealtimeData()
  const products = data.products
  const [searchTerm, setSearchTerm] = useState("")
  const [filterStatus, setFilterStatus] = useState("all")
  const [sortBy, setSortBy] = useState("name")

  // Filter and sort products
  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchTerm.toLowerCase())
    
    let matchesStatus = true
    if (filterStatus === "low_stock") {
      matchesStatus = product.in_stock && Math.random() < 0.3 // Mock low stock
    } else if (filterStatus === "out_of_stock") {
      matchesStatus = !product.in_stock
    } else if (filterStatus === "in_stock") {
      matchesStatus = product.in_stock
    }
    
    return matchesSearch && matchesStatus
  }).sort((a, b) => {
    switch (sortBy) {
      case "name":
        return a.name.localeCompare(b.name)
      case "price":
        return b.price - a.price
      case "category":
        return a.category.localeCompare(b.category)
      default:
        return 0
    }
  })

  const inventoryStats = {
    totalProducts: products.length,
    inStock: products.filter(p => p.in_stock).length,
    outOfStock: products.filter(p => !p.in_stock).length,
    lowStock: products.filter(p => p.in_stock && Math.random() < 0.3).length, // Mock data
    totalValue: products.reduce((sum, product) => sum + product.price, 0),
    averageValue: products.length > 0 ? products.reduce((sum, product) => sum + product.price, 0) / products.length : 0
  }

  const getStockStatus = (product: any) => {
    if (!product.in_stock) {
      return { status: "out_of_stock", color: "bg-red-100 text-red-800", icon: AlertTriangle }
    }
    
    // Mock low stock logic
    const isLowStock = Math.random() < 0.3
    if (isLowStock) {
      return { status: "low_stock", color: "bg-yellow-100 text-yellow-800", icon: AlertTriangle }
    }
    
    return { status: "in_stock", color: "bg-green-100 text-green-800", icon: CheckCircle }
  }

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-PK", {
      style: "currency",
      currency: "PKR",
    }).format(price)
  }

  const getTypeBadge = (type: string) => {
    const colors = {
      dress: "bg-pink-100 text-pink-800",
      jacket: "bg-blue-100 text-blue-800",
      tshirt: "bg-green-100 text-green-800",
      handbag: "bg-[#D4AF37]/20 text-[#B8962E]",
      suit: "bg-gray-100 text-gray-800",
      shoes: "bg-orange-100 text-orange-800",
      accessories: "bg-yellow-100 text-yellow-800",
      skincare: "bg-[#D4AF37]/20 text-[#B8962E]",
      makeup: "bg-pink-100 text-pink-800",
      haircare: "bg-blue-100 text-blue-800",
      fragrance: "bg-purple-100 text-purple-800"
    }
    
    return (
      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${colors[type as keyof typeof colors] || 'bg-gray-100 text-gray-800'}`}>
        {type}
      </span>
    )
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-2 border-[#D4AF37]/30 border-t-[#D4AF37]"></div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Inventory Management</h1>
          <p className="text-gray-600">Track stock levels and manage your inventory</p>
        </div>
        <div className="flex space-x-3 mt-4 sm:mt-0">
          <Button variant="outline" className="flex items-center">
            <BarChart3 className="w-4 h-4 mr-2" />
            Analytics
          </Button>
          <Link href="/admin/add-product">
            <Button className="bg-[#D4AF37] hover:bg-[#B8962E] text-white">
              <Plus className="w-4 h-4 mr-2" />
              Add Product
            </Button>
          </Link>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
        <div className="bg-white p-4 rounded-2xl shadow-lg border border-gray-100">
          <div className="flex items-center">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Package className="h-5 w-5 text-blue-600" />
            </div>
            <div className="ml-3">
              <p className="text-xs font-medium text-gray-600">Total Products</p>
              <p className="text-lg font-bold text-gray-900">{inventoryStats.totalProducts}</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white p-4 rounded-2xl shadow-lg border border-gray-100">
          <div className="flex items-center">
            <div className="p-2 bg-green-100 rounded-lg">
              <CheckCircle className="h-5 w-5 text-green-600" />
            </div>
            <div className="ml-3">
              <p className="text-xs font-medium text-gray-600">In Stock</p>
              <p className="text-lg font-bold text-gray-900">{inventoryStats.inStock}</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white p-4 rounded-2xl shadow-lg border border-gray-100">
          <div className="flex items-center">
            <div className="p-2 bg-red-100 rounded-lg">
              <AlertTriangle className="h-5 w-5 text-red-600" />
            </div>
            <div className="ml-3">
              <p className="text-xs font-medium text-gray-600">Out of Stock</p>
              <p className="text-lg font-bold text-gray-900">{inventoryStats.outOfStock}</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white p-4 rounded-2xl shadow-lg border border-gray-100">
          <div className="flex items-center">
            <div className="p-2 bg-yellow-100 rounded-lg">
              <AlertTriangle className="h-5 w-5 text-yellow-600" />
            </div>
            <div className="ml-3">
              <p className="text-xs font-medium text-gray-600">Low Stock</p>
              <p className="text-lg font-bold text-gray-900">{inventoryStats.lowStock}</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white p-4 rounded-2xl shadow-lg border border-gray-100">
          <div className="flex items-center">
            <div className="p-2 bg-[#D4AF37]/20 rounded-lg">
              <DollarSign className="h-5 w-5 text-[#B8962E]" />
            </div>
            <div className="ml-3">
              <p className="text-xs font-medium text-gray-600">Total Value</p>
              <p className="text-lg font-bold text-gray-900">{formatPrice(inventoryStats.totalValue)}</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white p-4 rounded-2xl shadow-lg border border-gray-100">
          <div className="flex items-center">
            <div className="p-2 bg-orange-100 rounded-lg">
              <TrendingUp className="h-5 w-5 text-orange-600" />
            </div>
            <div className="ml-3">
              <p className="text-xs font-medium text-gray-600">Avg Value</p>
              <p className="text-lg font-bold text-gray-900">{formatPrice(inventoryStats.averageValue)}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Search</label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#D4AF37] focus:border-[#D4AF37]"
              />
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Stock Status</label>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#D4AF37] focus:border-[#D4AF37]"
            >
              <option value="all">All Status</option>
              <option value="in_stock">In Stock</option>
              <option value="low_stock">Low Stock</option>
              <option value="out_of_stock">Out of Stock</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Sort By</label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#D4AF37] focus:border-[#D4AF37]"
            >
              <option value="name">Name</option>
              <option value="price">Price</option>
              <option value="category">Category</option>
            </select>
          </div>
          
          <div className="flex items-end">
            <Button variant="outline" className="w-full">
              <Filter className="w-4 h-4 mr-2" />
              More Filters
            </Button>
          </div>
        </div>
      </div>

      {/* Inventory Table */}
      <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Product
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Category
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Type
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Price
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Stock Status
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Value
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredProducts.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-6 py-12 text-center text-gray-500">
                    {searchTerm || filterStatus !== "all" 
                      ? "No products match your filters" 
                      : "No products found."}
                  </td>
                </tr>
              ) : (
                filteredProducts.map((product) => {
                  const stockStatus = getStockStatus(product)
                  const StockIcon = stockStatus.icon
                  
                  return (
                    <motion.tr
                      key={product.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="hover:bg-gray-50"
                    >
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="flex-shrink-0 h-12 w-12">
                            <img
                              className="h-12 w-12 rounded-lg object-cover"
                              src={product.image || "/placeholder.svg"}
                              alt={product.name}
                            />
                          </div>
                          <div className="ml-4">
                            <div className="text-sm font-medium text-gray-900">{product.name}</div>
                            <div className="text-sm text-gray-500 truncate max-w-xs">
                              {product.description}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {product.category}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {getTypeBadge(product.type)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900">
                        {formatPrice(product.price)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${stockStatus.color}`}>
                          <StockIcon className="w-3 h-3 mr-1" />
                          {stockStatus.status.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900">
                        {formatPrice(product.price)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <div className="flex space-x-2">
                          <Link href={`/admin/edit/${product.id}`}>
                            <Button variant="outline" size="sm">
                              <Edit className="h-4 w-4" />
                            </Button>
                          </Link>
                          <Link href={`/product/${product.id}`}>
                            <Button variant="outline" size="sm">
                              <Eye className="h-4 w-4" />
                            </Button>
                          </Link>
                        </div>
                      </td>
                    </motion.tr>
                  )
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Low Stock Alert */}
      {inventoryStats.lowStock > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-yellow-50 border border-yellow-200 rounded-2xl p-6"
        >
          <div className="flex items-center">
            <AlertTriangle className="h-6 w-6 text-yellow-600 mr-3" />
            <div>
              <h3 className="text-lg font-semibold text-yellow-800">Low Stock Alert</h3>
              <p className="text-sm text-yellow-700">
                {inventoryStats.lowStock} products are running low on stock. Consider restocking soon.
              </p>
            </div>
          </div>
        </motion.div>
      )}

      {/* Out of Stock Alert */}
      {inventoryStats.outOfStock > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-red-50 border border-red-200 rounded-2xl p-6"
        >
          <div className="flex items-center">
            <AlertTriangle className="h-6 w-6 text-red-600 mr-3" />
            <div>
              <h3 className="text-lg font-semibold text-red-800">Out of Stock Alert</h3>
              <p className="text-sm text-red-700">
                {inventoryStats.outOfStock} products are out of stock. Restock immediately to avoid losing sales.
              </p>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  )
}
