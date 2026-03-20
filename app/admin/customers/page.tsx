"use client"

import { useState } from "react"
import { useRealtimeData } from "@/hooks/useRealtimeData"
import { motion } from "framer-motion"
import { 
  Search, 
  Filter,
  Users,
  Mail,
  Phone,
  MapPin,
  Calendar,
  ShoppingBag,
  DollarSign,
  Star,
  MoreVertical,
  Eye,
  Edit,
  Trash2,
  UserPlus
} from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import toast from "react-hot-toast"

export default function CustomersPage() {
  const { data, loading } = useRealtimeData()
  const [searchTerm, setSearchTerm] = useState("")
  const [filterStatus, setFilterStatus] = useState("all")
  const [selectedCustomer, setSelectedCustomer] = useState<any>(null)

  // Use real customer data from database
  const customers = data.customers.map((customer: any) => ({
    id: customer.id,
    name: customer.name,
    email: customer.email,
    phone: customer.phone,
    address: customer.address,
    city: customer.city,
    postalCode: customer.postal_code,
    country: customer.country,
    notes: customer.notes,
    status: customer.status,
    totalOrders: customer.total_orders || 0,
    totalSpent: customer.total_spent || 0,
    joinDate: customer.created_at,
    lastOrder: customer.updated_at,
    averageOrderValue: customer.total_orders > 0 ? customer.total_spent / customer.total_orders : 0,
    rating: 4.5,
    tags: customer.total_orders > 10 ? ['VIP'] : customer.total_orders > 5 ? ['Regular'] : ['New']
  }))

  const getStatusBadge = (status: string) => {
    return status === "active" ? (
      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
        Active
      </span>
    ) : (
      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
        Inactive
      </span>
    )
  }

  const getTagBadge = (tag: string) => {
    const colors = {
      "VIP": "bg-[#D4AF37]/20 text-[#B8962E]",
      "Frequent Buyer": "bg-blue-100 text-blue-800",
      "High Value": "bg-yellow-100 text-yellow-800",
      "Regular": "bg-green-100 text-green-800",
      "New Customer": "bg-orange-100 text-orange-800"
    }
    
    return (
      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${colors[tag as keyof typeof colors] || 'bg-gray-100 text-gray-800'}`}>
        {tag}
      </span>
    )
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-PK", {
      year: "numeric",
      month: "short",
      day: "numeric"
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
      customers: customers.map(customer => ({
        id: customer.id,
        name: customer.name,
        email: customer.email,
        phone: customer.phone,
        totalOrders: customer.totalOrders,
        totalSpent: customer.totalSpent,
        averageOrderValue: customer.averageOrderValue,
        status: customer.status,
        tags: customer.tags
      })),
      timestamp: new Date().toISOString()
    }

    const blob = new Blob([JSON.stringify(dataToExport, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `customers-export-${new Date().toISOString().split('T')[0]}.json`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
    
    toast.success("Customers exported successfully!")
  }

  const filteredCustomers = customers.filter((customer) => {
    const matchesSearch = customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         customer.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         customer.phone.includes(searchTerm)
    const matchesStatus = filterStatus === "all" || customer.status === filterStatus
    
    return matchesSearch && matchesStatus
  })

  const customerStats = {
    total: customers.length,
    active: customers.filter(c => c.status === "active").length,
    inactive: customers.filter(c => c.status === "inactive").length,
    vip: customers.filter(c => c.tags.includes("VIP")).length,
    totalRevenue: customers.reduce((sum, customer) => sum + customer.totalSpent, 0),
    averageOrderValue: customers.reduce((sum, customer) => sum + customer.averageOrderValue, 0) / customers.length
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
          <h1 className="text-3xl font-bold text-gray-900">Customers</h1>
          <p className="text-gray-600">Manage your customer database and track customer insights</p>
        </div>
        <div className="flex space-x-3 mt-4 sm:mt-0">
          <Link href="/admin/customers/new">
            <Button variant="outline" className="flex items-center">
              <UserPlus className="w-4 h-4 mr-2" />
              Add Customer
            </Button>
          </Link>
          <Button onClick={handleExport} className="bg-[#D4AF37] hover:bg-[#B8962E] text-white">
            <Users className="w-4 h-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
        <div className="bg-white p-4 rounded-2xl shadow-lg border border-gray-100">
          <div className="flex items-center">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Users className="h-5 w-5 text-blue-600" />
            </div>
            <div className="ml-3">
              <p className="text-xs font-medium text-gray-600">Total Customers</p>
              <p className="text-lg font-bold text-gray-900">{customerStats.total}</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white p-4 rounded-2xl shadow-lg border border-gray-100">
          <div className="flex items-center">
            <div className="p-2 bg-green-100 rounded-lg">
              <Users className="h-5 w-5 text-green-600" />
            </div>
            <div className="ml-3">
              <p className="text-xs font-medium text-gray-600">Active</p>
              <p className="text-lg font-bold text-gray-900">{customerStats.active}</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white p-4 rounded-2xl shadow-lg border border-gray-100">
          <div className="flex items-center">
            <div className="p-2 bg-gray-100 rounded-lg">
              <Users className="h-5 w-5 text-gray-600" />
            </div>
            <div className="ml-3">
              <p className="text-xs font-medium text-gray-600">Inactive</p>
              <p className="text-lg font-bold text-gray-900">{customerStats.inactive}</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white p-4 rounded-2xl shadow-lg border border-gray-100">
          <div className="flex items-center">
            <div className="p-2 bg-[#D4AF37]/20 rounded-lg">
              <Star className="h-5 w-5 text-[#B8962E]" />
            </div>
            <div className="ml-3">
              <p className="text-xs font-medium text-gray-600">VIP Customers</p>
              <p className="text-lg font-bold text-gray-900">{customerStats.vip}</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white p-4 rounded-2xl shadow-lg border border-gray-100">
          <div className="flex items-center">
            <div className="p-2 bg-green-100 rounded-lg">
              <DollarSign className="h-5 w-5 text-green-600" />
            </div>
            <div className="ml-3">
              <p className="text-xs font-medium text-gray-600">Total Revenue</p>
              <p className="text-lg font-bold text-gray-900">{formatPrice(customerStats.totalRevenue)}</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white p-4 rounded-2xl shadow-lg border border-gray-100">
          <div className="flex items-center">
            <div className="p-2 bg-orange-100 rounded-lg">
              <ShoppingBag className="h-5 w-5 text-orange-600" />
            </div>
            <div className="ml-3">
              <p className="text-xs font-medium text-gray-600">Avg Order Value</p>
              <p className="text-lg font-bold text-gray-900">{formatPrice(customerStats.averageOrderValue)}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Search</label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search customers..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#D4AF37] focus:border-[#D4AF37]"
              />
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#D4AF37] focus:border-[#D4AF37]"
            >
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>
        </div>
      </div>

      {/* Customers Table */}
      <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Customer
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Contact
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Orders
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Total Spent
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Tags
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredCustomers.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-6 py-12 text-center text-gray-500">
                    {searchTerm || filterStatus !== "all" 
                      ? "No customers match your filters" 
                      : "No customers found."}
                  </td>
                </tr>
              ) : (
                filteredCustomers.map((customer) => (
                  <motion.tr
                    key={customer.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="hover:bg-gray-50"
                  >
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="w-10 h-10 bg-[#D4AF37]/20 rounded-full flex items-center justify-center text-[#B8962E] font-semibold">
                          <span className="text-sm font-semibold">
                            {customer.name.charAt(0)}
                          </span>
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-gray-900">{customer.name}</div>
                          <div className="text-sm text-gray-500">ID: {customer.id}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{customer.email}</div>
                      <div className="text-sm text-gray-500">{customer.phone}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">{customer.totalOrders}</div>
                      <div className="text-sm text-gray-500">Avg: {formatPrice(customer.averageOrderValue)}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900">
                      {formatPrice(customer.totalSpent)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {getStatusBadge(customer.status)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex flex-wrap gap-1">
                        {customer.tags.slice(0, 2).map((tag: string, index: number) => (
                          <span key={index}>
                            {getTagBadge(tag)}
                          </span>
                        ))}
                        {customer.tags.length > 2 && (
                          <span className="text-xs text-gray-500">+{customer.tags.length - 2}</span>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex space-x-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setSelectedCustomer(customer)}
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

      {/* Customer Details Modal */}
      {selectedCustomer && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-900">Customer Details - {selectedCustomer.name}</h3>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setSelectedCustomer(null)}
                >
                  ×
                </Button>
              </div>
            </div>
            
            <div className="p-6 space-y-6">
              {/* Customer Information */}
              <div>
                <h4 className="text-md font-semibold text-gray-900 mb-4">Customer Information</h4>
                <div className="bg-gray-50 rounded-xl p-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-center">
                      <Users className="h-5 w-5 text-gray-400 mr-3" />
                      <div>
                        <p className="text-sm font-medium text-gray-900">{selectedCustomer.name}</p>
                        <p className="text-sm text-gray-500">Full Name</p>
                      </div>
                    </div>
                    <div className="flex items-center">
                      <Mail className="h-5 w-5 text-gray-400 mr-3" />
                      <div>
                        <p className="text-sm font-medium text-gray-900">{selectedCustomer.email}</p>
                        <p className="text-sm text-gray-500">Email Address</p>
                      </div>
                    </div>
                    <div className="flex items-center">
                      <Phone className="h-5 w-5 text-gray-400 mr-3" />
                      <div>
                        <p className="text-sm font-medium text-gray-900">{selectedCustomer.phone}</p>
                        <p className="text-sm text-gray-500">Phone Number</p>
                      </div>
                    </div>
                    <div className="flex items-center">
                      <MapPin className="h-5 w-5 text-gray-400 mr-3" />
                      <div>
                        <p className="text-sm font-medium text-gray-900">{selectedCustomer.address}</p>
                        <p className="text-sm text-gray-500">Address</p>
                      </div>
                    </div>
                    <div className="flex items-center">
                      <Calendar className="h-5 w-5 text-gray-400 mr-3" />
                      <div>
                        <p className="text-sm font-medium text-gray-900">{formatDate(selectedCustomer.joinDate)}</p>
                        <p className="text-sm text-gray-500">Join Date</p>
                      </div>
                    </div>
                    <div className="flex items-center">
                      <Star className="h-5 w-5 text-gray-400 mr-3" />
                      <div>
                        <p className="text-sm font-medium text-gray-900">{selectedCustomer.rating}/5.0</p>
                        <p className="text-sm text-gray-500">Customer Rating</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Order Statistics */}
              <div>
                <h4 className="text-md font-semibold text-gray-900 mb-4">Order Statistics</h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-blue-50 rounded-xl p-4">
                    <div className="flex items-center">
                      <ShoppingBag className="h-8 w-8 text-blue-600 mr-3" />
                      <div>
                        <p className="text-2xl font-bold text-blue-900">{selectedCustomer.totalOrders}</p>
                        <p className="text-sm text-blue-700">Total Orders</p>
                      </div>
                    </div>
                  </div>
                  <div className="bg-green-50 rounded-xl p-4">
                    <div className="flex items-center">
                      <DollarSign className="h-8 w-8 text-green-600 mr-3" />
                      <div>
                        <p className="text-2xl font-bold text-green-900">{formatPrice(selectedCustomer.totalSpent)}</p>
                        <p className="text-sm text-green-700">Total Spent</p>
                      </div>
                    </div>
                  </div>
                  <div className="bg-[#D4AF37]/10 rounded-xl p-4">
                    <div className="flex items-center">
                      <DollarSign className="h-8 w-8 text-[#B8962E] mr-3" />
                      <div>
                        <p className="text-2xl font-bold text-[#B8962E]">{formatPrice(selectedCustomer.averageOrderValue)}</p>
                        <p className="text-sm text-[#B8962E]/80">Avg Order Value</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Customer Tags */}
              <div>
                <h4 className="text-md font-semibold text-gray-900 mb-4">Customer Tags</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedCustomer.tags.map((tag: string, index: number) => (
                    <span key={index}>
                      {getTagBadge(tag)}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="p-6 border-t border-gray-200 flex justify-end space-x-3">
              <Button variant="outline" onClick={() => setSelectedCustomer(null)}>
                Close
              </Button>
              <Button className="bg-[#D4AF37] hover:bg-[#B8962E] text-white">
                Edit Customer
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
