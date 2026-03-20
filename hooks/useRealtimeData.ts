"use client"

import { useState, useEffect, useCallback } from "react"
import { apiClient } from "@/lib/api-client"
import toast from "react-hot-toast"

export function useRealtimeData() {
  const [data, setData] = useState({
    products: [],
    orders: [],
    customers: [],
    analytics: {
      totalRevenue: 0,
      totalOrders: 0,
      totalProducts: 0,
      totalCustomers: 0,
      averageOrderValue: 0,
      conversionRate: 0,
      salesData: [],
      categoryData: [],
      recentOrders: [],
      topProducts: []
    }
  })
  const [loading, setLoading] = useState(true)
  const [lastUpdated, setLastUpdated] = useState<Date>(new Date())

  const fetchAllData = useCallback(async () => {
    try {
      setLoading(true)
      
      const [productsResult, ordersResult, customersResult] = await Promise.all([
        apiClient.getProducts(),
        apiClient.getOrders(),
        fetch("/api/customers").then(async (res) => {
          const ct = res.headers.get("content-type") || ""
          if (!ct.includes("application/json")) return { success: false, data: [] }
          return res.json()
        })
      ])

      const products = productsResult.success ? productsResult.data || [] : []
      const orders = ordersResult.success ? ordersResult.data || [] : []
      const customers = Array.isArray(customersResult?.data) ? customersResult.data : (customersResult?.success ? customersResult.data || [] : [])

      // Calculate analytics
      const totalRevenue = orders.reduce((sum: number, order: any) => sum + (order.total || 0), 0)
      const totalOrders = orders.length
      const totalProducts = products.length
      const totalCustomers = new Set(orders.map((order: any) => order.customer?.email || order.customer?.id)).size
      const averageOrderValue = totalOrders > 0 ? totalRevenue / totalOrders : 0
      const conversionRate = 3.2 // Mock data - would be calculated from actual visitor data

      // Generate sales data for charts
      const salesData = generateSalesData(orders)
      const categoryData = generateCategoryData(products)
      const recentOrders = orders.slice(0, 5).map((order: any) => {
        const rawStatus = (order.status || 'pending').toString().toLowerCase()
        const statusDisplay = rawStatus.charAt(0).toUpperCase() + rawStatus.slice(1)
        return {
          id: order.id,
          customer: order.customer?.name || order.customer?.email || 'Unknown Customer',
          amount: order.total || 0,
          status: statusDisplay,
          date: order.created_at || order.order_date || order.orderDate || new Date().toISOString()
        }
      })
      const topProducts = generateTopProducts(products, orders)

      setData({
        products,
        orders,
        customers,
        analytics: {
          totalRevenue,
          totalOrders,
          totalProducts,
          totalCustomers,
          averageOrderValue,
          conversionRate,
          salesData,
          categoryData,
          recentOrders,
          topProducts
        }
      })
      
      setLastUpdated(new Date())
    } catch (error) {
      console.error("Error fetching real-time data:", error)
      toast.error("Failed to fetch data")
    } finally {
      setLoading(false)
    }
  }, [])

  const generateSalesData = (orders: any[]) => {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug']
    return months.map(month => {
      const monthOrders = orders.filter(order => {
        const orderDate = new Date(order.created_at || order.orderDate || new Date())
        return orderDate.toLocaleDateString('en-US', { month: 'short' }) === month
      })
      
      return {
        name: month,
        sales: monthOrders.reduce((sum, order) => sum + (order.total || 0), 0),
        orders: monthOrders.length,
        customers: new Set(monthOrders.map(order => order.customer?.email || order.customer?.id)).size
      }
    })
  }

  const getCategoryDisplayName = (key: string) => {
    const map: Record<string, string> = {
      women: 'Skincare',
      men: 'Makeup',
      kids: 'Haircare',
      skincare: 'Skincare',
      makeup: 'Makeup',
      haircare: 'Haircare',
      fragrance: 'Fragrance',
      accessories: 'Accessories',
    }
    return map[(key || '').toLowerCase()] || (key ? key.charAt(0).toUpperCase() + key.slice(1) : 'Other')
  }

  const generateCategoryData = (products: any[]) => {
    const categoryCount = products.reduce((acc: any, product: any) => {
      const key = product.category || 'other'
      acc[key] = (acc[key] || 0) + 1
      return acc
    }, {})

    return Object.entries(categoryCount).map(([key, value]) => ({
      name: getCategoryDisplayName(key),
      value: value as number,
      color: getCategoryColor(key)
    }))
  }

  const generateTopProducts = (products: any[], orders: any[]) => {
    const productMap = new Map<string, { name: string; sales: number; revenue: number }>()
    orders.forEach((order: any) => {
      const items = order.items || []
      items.forEach((item: any) => {
        const name = item.product_name || item.productName || item.name || 'Unknown'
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
    const fromOrders = Array.from(productMap.values())
      .sort((a, b) => b.revenue - a.revenue)
      .slice(0, 5)
    if (fromOrders.length > 0) {
      return fromOrders.map((p) => ({ name: p.name, sales: p.sales, revenue: p.revenue, growth: 0 }))
    }
    return products.slice(0, 5).map((product: any) => ({
      name: product.name,
      sales: 0,
      revenue: 0,
      growth: 0
    }))
  }

  const getCategoryColor = (category: string) => {
    const colors: { [key: string]: string } = {
      skincare: '#8884d8',
      makeup: '#82ca9d',
      haircare: '#ffc658',
      fragrance: '#D4AF37',
      accessories: '#ff7300',
      women: '#8884d8',
      men: '#82ca9d',
      kids: '#ffc658',
    }
    return colors[category?.toLowerCase()] || '#8884d8'
  }

  const refreshData = useCallback(() => {
    fetchAllData()
  }, [fetchAllData])

  const updateOrderStatus = useCallback(async (orderId: string, status: string) => {
    try {
      const result = await apiClient.updateOrder(orderId, { status })
      if (result.success) {
        toast.success("Order status updated successfully")
        refreshData()
      } else {
        toast.error(result.error || "Failed to update order status")
      }
    } catch (error) {
      console.error("Error updating order status:", error)
      toast.error("Failed to update order status")
    }
  }, [refreshData])

  const deleteProduct = useCallback(async (productId: string) => {
    try {
      const result = await apiClient.deleteProduct(productId)
      if (result.success) {
        toast.success("Product deleted successfully")
        refreshData()
      } else {
        toast.error(result.error || "Failed to delete product")
      }
    } catch (error) {
      console.error("Error deleting product:", error)
      toast.error("Failed to delete product")
    }
  }, [refreshData])

  const createProduct = useCallback(async (productData: any) => {
    try {
      const result = await apiClient.createProduct(productData)
      if (result.success) {
        toast.success("Product created successfully")
        refreshData()
        return result
      } else {
        toast.error(result.error || "Failed to create product")
        return result
      }
    } catch (error) {
      console.error("Error creating product:", error)
      toast.error("Failed to create product")
      return { success: false, error: "Failed to create product" }
    }
  }, [refreshData])

  const updateProduct = useCallback(async (productId: string, productData: any) => {
    try {
      const result = await apiClient.updateProduct(productId, productData)
      if (result.success) {
        toast.success("Product updated successfully")
        refreshData()
        return result
      } else {
        toast.error(result.error || "Failed to update product")
        return result
      }
    } catch (error) {
      console.error("Error updating product:", error)
      toast.error("Failed to update product")
      return { success: false, error: "Failed to update product" }
    }
  }, [refreshData])

  useEffect(() => {
    fetchAllData()
    
    // Set up auto-refresh every 30 seconds
    const interval = setInterval(fetchAllData, 30000)
    
    return () => clearInterval(interval)
  }, [fetchAllData])

  return {
    data,
    loading,
    lastUpdated,
    refreshData,
    updateOrderStatus,
    deleteProduct,
    createProduct,
    updateProduct
  }
}
