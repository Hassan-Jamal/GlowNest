"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { motion } from "framer-motion"
import {
  ArrowLeft,
  User,
  Mail,
  Phone,
  MapPin,
  UserPlus,
  FileText,
  Loader2
} from "lucide-react"
import { Button } from "@/components/ui/button"
import toast from "react-hot-toast"

export default function NewCustomerPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [customer, setCustomer] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    postalCode: "",
    country: "Pakistan",
    notes: ""
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!customer.name || !customer.email || !customer.phone || !customer.address) {
      toast.error("Please fill in all required fields")
      return
    }

    setLoading(true)

    try {
      const response = await fetch("/api/customers", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(customer),
      })

      if (response.ok) {
        toast.success("Customer created successfully!")
        router.push("/admin/customers")
      } else {
        const error = await response.json()
        toast.error(error.message || "Failed to create customer")
      }
    } catch (error) {
      console.error("Error creating customer:", error)
      toast.error("Failed to create customer")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-4">
          <Link href="/admin/customers">
            <Button variant="outline" className="flex items-center border-[var(--nude)] hover:bg-[var(--muted)]">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Add New Customer</h1>
            <p className="text-sm text-gray-600">Create a new customer profile for GlowNest</p>
          </div>
        </div>
      </div>

      <div className="max-w-3xl">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Personal Information */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl p-6 shadow-md border border-[var(--nude)]"
          >
            <div className="flex items-center gap-2 mb-6">
              <div className="p-2 bg-[var(--gold)]/10 rounded-lg">
                <User className="h-5 w-5 text-[var(--gold)]" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900">Personal Information</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Full Name *</label>
                <input
                  type="text"
                  value={customer.name}
                  onChange={(e) => setCustomer((prev) => ({ ...prev, name: e.target.value }))}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[var(--gold)] focus:border-[var(--gold)]"
                  placeholder="Enter full name"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email Address *</label>
                <input
                  type="email"
                  value={customer.email}
                  onChange={(e) => setCustomer((prev) => ({ ...prev, email: e.target.value }))}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[var(--gold)] focus:border-[var(--gold)]"
                  placeholder="customer@email.com"
                  required
                />
              </div>
            </div>
          </motion.div>

          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="bg-white rounded-2xl p-6 shadow-md border border-[var(--nude)]"
          >
            <div className="flex items-center gap-2 mb-6">
              <div className="p-2 bg-[var(--gold)]/10 rounded-lg">
                <Phone className="h-5 w-5 text-[var(--gold)]" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900">Contact Information</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number *</label>
                <input
                  type="tel"
                  value={customer.phone}
                  onChange={(e) => setCustomer((prev) => ({ ...prev, phone: e.target.value }))}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[var(--gold)] focus:border-[var(--gold)]"
                  placeholder="+92 300 0000000"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">City</label>
                <input
                  type="text"
                  value={customer.city}
                  onChange={(e) => setCustomer((prev) => ({ ...prev, city: e.target.value }))}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[var(--gold)] focus:border-[var(--gold)]"
                  placeholder="e.g. Lahore, Karachi"
                />
              </div>
            </div>
          </motion.div>

          {/* Address Information */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-2xl p-6 shadow-md border border-[var(--nude)]"
          >
            <div className="flex items-center gap-2 mb-6">
              <div className="p-2 bg-[var(--gold)]/10 rounded-lg">
                <MapPin className="h-5 w-5 text-[var(--gold)]" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900">Address Information</h3>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Street Address *</label>
                <textarea
                  value={customer.address}
                  onChange={(e) => setCustomer((prev) => ({ ...prev, address: e.target.value }))}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[var(--gold)] focus:border-[var(--gold)] resize-none"
                  rows={3}
                  placeholder="House / building, area, landmark"
                  required
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Postal Code</label>
                  <input
                    type="text"
                    value={customer.postalCode}
                    onChange={(e) => setCustomer((prev) => ({ ...prev, postalCode: e.target.value }))}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[var(--gold)] focus:border-[var(--gold)]"
                    placeholder="e.g. 54000"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Country</label>
                  <select
                    value={customer.country}
                    onChange={(e) => setCustomer((prev) => ({ ...prev, country: e.target.value }))}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[var(--gold)] focus:border-[var(--gold)]"
                  >
                    <option value="Pakistan">Pakistan</option>
                    <option value="India">India</option>
                    <option value="Bangladesh">Bangladesh</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Additional Information */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="bg-white rounded-2xl p-6 shadow-md border border-[var(--nude)]"
          >
            <div className="flex items-center gap-2 mb-4">
              <div className="p-2 bg-[var(--gold)]/10 rounded-lg">
                <FileText className="h-5 w-5 text-[var(--gold)]" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900">Additional Information</h3>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Notes</label>
              <textarea
                value={customer.notes}
                onChange={(e) => setCustomer((prev) => ({ ...prev, notes: e.target.value }))}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[var(--gold)] focus:border-[var(--gold)] resize-none"
                rows={4}
                placeholder="Any additional notes about the customer..."
              />
            </div>
          </motion.div>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex flex-col-reverse sm:flex-row sm:justify-end gap-3 pt-2"
          >
            <Link href="/admin/customers" className="sm:order-2">
              <Button
                type="button"
                variant="outline"
                disabled={loading}
                className="w-full sm:w-auto border-[var(--nude)] hover:bg-[var(--muted)]"
              >
                Cancel
              </Button>
            </Link>
            <Button
              type="submit"
              disabled={loading}
              className="w-full sm:w-auto bg-[var(--gold)] hover:bg-[var(--gold)]/90 text-white font-semibold px-6 py-6 sm:py-3 rounded-xl focus:ring-2 focus:ring-[var(--gold)] focus:ring-offset-2"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Creating...
                </>
              ) : (
                <>
                  <UserPlus className="w-4 h-4 mr-2" />
                  Create Customer
                </>
              )}
            </Button>
          </motion.div>
        </form>
      </div>
    </div>
  )
}
