"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { useCart } from "@/context/cart-context"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useForm } from "react-hook-form"
import { createOrder } from "@/lib/api"
import { motion } from "framer-motion"
import { useRouter } from "next/navigation"
import toast from "react-hot-toast"
import { CreditCard, Lock, Truck, Shield, ArrowLeft, Check } from "lucide-react"
import Link from "next/link"

interface CheckoutFormData {
  customerName: string
  email: string
  phone: string
  address: string
  city: string
  postalCode: string
}

export default function CheckoutPage() {
  const { items, total, clearCart } = useCart()
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CheckoutFormData>()

  const shipping = items.length > 0 ? 500 : 0
  const tax = Math.round(total * 0.17)
  const finalTotal = total + shipping + tax

  const onSubmit = async (data: CheckoutFormData) => {
    if (items.length === 0) {
      toast.error("Your cart is empty")
      return
    }

    setIsLoading(true)
    try {
      // Format order data to match API expectations
      const orderData = {
        customer_name: data.customerName,
        email: data.email,
        phone: data.phone,
        address: `${data.address}, ${data.city}, ${data.postalCode}`,
        city: data.city,
        postal_code: data.postalCode,
        items: items.map((item) => ({
          productId: item.productId,
          productName: item.name,
          quantity: item.quantity,
          price: item.price,
        })),
        total_amount: finalTotal,
        status: "pending",
        payment_method: "cash_on_delivery",
      }

      const order = await createOrder(orderData)
      if (order && order.id) {
        toast.success("Order placed successfully!")
        clearCart()
        router.push(`/track-order?orderId=${order.id}`)
      } else {
        throw new Error("Failed to create order - no order ID returned")
      }
    } catch (error: unknown) {
      console.error("Error placing order:", error)
      const msg = error instanceof Error ? error.message : ""
      if (/API key|Supabase|service.role|configuration/i.test(msg)) {
        toast.error("Order service is not configured. Please add SUPABASE_SERVICE_ROLE_KEY to .env.local and restart the server.")
      } else {
        toast.error("Failed to place order. Please try again.")
      }
    } finally {
      setIsLoading(false)
    }
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
        <Header />
        <div className="min-h-[60vh] flex items-center justify-center px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-md"
          >
            <h1 className="text-3xl font-serif font-bold mb-4 text-gray-900">Your Cart is Empty</h1>
            <p className="text-gray-600 mb-8 text-lg">Add items to your cart before checking out</p>
            <Button onClick={() => router.push("/collection")} className="bg-[var(--gold)] hover:bg-[var(--gold)]/90 text-white px-8 py-6 text-lg">
              Continue Shopping
            </Button>
          </motion.div>
        </div>
        <Footer />
      </div>
    )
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
          <Link href="/cart" className="inline-flex items-center text-[var(--gold)] hover:opacity-90 mb-4 group">
            <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
            Back to Cart
          </Link>
          <h1 className="text-4xl md:text-5xl font-serif font-bold mb-2 text-gray-900">Checkout</h1>
          <p className="text-gray-600 text-lg">Complete your order information below</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Checkout Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-2"
          >
            <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
              {/* Security Badge */}
              <div className="flex items-center gap-2 mb-6 pb-6 border-b border-gray-200">
                <Lock className="w-5 h-5 text-green-600" />
                <span className="text-sm text-gray-600">
                  <span className="font-semibold text-gray-900">Secure Checkout</span> - Your information is encrypted and safe
                </span>
              </div>

              <h2 className="text-2xl font-serif font-bold mb-6 text-gray-900">Shipping Information</h2>
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div>
                  <label className="block text-sm font-semibold mb-2 text-gray-700">Full Name *</label>
                <Input
                  {...register("customerName", { required: "Name is required" })}
                  placeholder="John Doe"
                    className="w-full h-12 border-2 border-gray-200 focus:border-[var(--gold)] rounded-lg px-4"
                />
                {errors.customerName && <p className="text-red-500 text-sm mt-1">{errors.customerName.message}</p>}
              </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                    <label className="block text-sm font-semibold mb-2 text-gray-700">Email *</label>
                <Input
                      {...register("email", { 
                        required: "Email is required",
                        pattern: {
                          value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                          message: "Invalid email address"
                        }
                      })}
                  type="email"
                  placeholder="john@example.com"
                      className="w-full h-12 border-2 border-gray-200 focus:border-[var(--gold)] rounded-lg px-4"
                />
                {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>}
              </div>

              <div>
                    <label className="block text-sm font-semibold mb-2 text-gray-700">Phone *</label>
                <Input
                  {...register("phone", { required: "Phone is required" })}
                  placeholder="03030824536"
                      className="w-full h-12 border-2 border-gray-200 focus:border-[var(--gold)] rounded-lg px-4"
                />
                {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone.message}</p>}
                  </div>
              </div>

              <div>
                  <label className="block text-sm font-semibold mb-2 text-gray-700">Street Address *</label>
                <Input
                  {...register("address", { required: "Address is required" })}
                  placeholder="123 Main Street"
                    className="w-full h-12 border-2 border-gray-200 focus:border-[var(--gold)] rounded-lg px-4"
                />
                {errors.address && <p className="text-red-500 text-sm mt-1">{errors.address.message}</p>}
              </div>

                <div className="grid grid-cols-2 gap-6">
                <div>
                    <label className="block text-sm font-semibold mb-2 text-gray-700">City *</label>
                  <Input
                    {...register("city", { required: "City is required" })}
                    placeholder="Karachi"
                      className="w-full h-12 border-2 border-gray-200 focus:border-[var(--gold)] rounded-lg px-4"
                  />
                  {errors.city && <p className="text-red-500 text-sm mt-1">{errors.city.message}</p>}
                </div>
                <div>
                    <label className="block text-sm font-semibold mb-2 text-gray-700">Postal Code *</label>
                  <Input
                    {...register("postalCode", { required: "Postal code is required" })}
                    placeholder="75500"
                      className="w-full h-12 border-2 border-gray-200 focus:border-[var(--gold)] rounded-lg px-4"
                  />
                  {errors.postalCode && <p className="text-red-500 text-sm mt-1">{errors.postalCode.message}</p>}
                </div>
              </div>

                {/* Payment Method */}
                <div className="pt-6 border-t border-gray-200">
                  <h3 className="text-lg font-semibold mb-4 text-gray-900">Payment Method</h3>
                  <div className="bg-[var(--muted)] rounded-lg p-4 border-2 border-[var(--gold)]">
                    <div className="flex items-center gap-3">
                      <CreditCard className="w-5 h-5 text-[var(--gold)]" />
                      <div>
                        <p className="font-semibold text-gray-900">Cash on Delivery</p>
                        <p className="text-sm text-gray-600">Pay when you receive your order</p>
                      </div>
                    </div>
                  </div>
                </div>

                <Button 
                  type="submit" 
                  disabled={isLoading} 
                  className="w-full bg-[var(--gold)] hover:bg-[var(--gold)]/90 text-white py-6 text-lg font-semibold shadow-lg hover:shadow-xl transition-all mt-8"
                >
                  {isLoading ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                      Processing Order...
                    </>
                  ) : (
                    <>
                      <Lock className="w-5 h-5 mr-2" />
                      Place Order Securely
                    </>
                  )}
              </Button>
            </form>
            </div>
          </motion.div>

          {/* Order Summary */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-1"
          >
            <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 sticky top-4">
              <h2 className="text-2xl font-serif font-bold mb-6 text-gray-900">Order Summary</h2>
              
              {/* Order Items */}
              <div className="space-y-4 mb-6 pb-6 border-b border-gray-200 max-h-64 overflow-y-auto">
              {items.map((item) => (
                  <div key={item.productId} className="flex gap-3">
                    <img
                      src={item.image || "/placeholder.svg"}
                      alt={item.name}
                      className="w-16 h-16 rounded-lg object-cover flex-shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-gray-900 line-clamp-2 text-sm">{item.name}</p>
                      <p className="text-sm text-gray-600">Qty: {item.quantity}</p>
                      <p className="text-sm font-semibold text-[var(--gold)]">Rs. {(item.price * item.quantity).toLocaleString()}</p>
                    </div>
                </div>
              ))}
            </div>

              {/* Price Breakdown */}
              <div className="space-y-3 mb-6 pb-6 border-b border-gray-200">
                <div className="flex justify-between text-gray-700">
                <span>Subtotal</span>
                  <span className="font-semibold">Rs. {total.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-gray-700">
                  <span>Shipping</span>
                  <span className="font-semibold">Rs. {shipping.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-gray-700">
                  <span>Tax (17%)</span>
                  <span className="font-semibold">Rs. {tax.toLocaleString()}</span>
                </div>
              </div>

              {/* Total */}
              <div className="flex justify-between items-center mb-6 pb-6 border-b border-gray-200">
                <span className="text-xl font-bold text-gray-900">Total</span>
                <span className="text-2xl font-bold text-[var(--gold)]">Rs. {finalTotal.toLocaleString()}</span>
              </div>

              {/* Benefits */}
              <div className="space-y-3">
                <div className="flex items-start gap-3 text-sm text-gray-600">
                  <Truck className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>Free shipping on orders over Rs. 5,000</span>
                </div>
                <div className="flex items-start gap-3 text-sm text-gray-600">
                  <Shield className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <span>30-day return policy</span>
                </div>
                <div className="flex items-start gap-3 text-sm text-gray-600">
                  <Check className="w-5 h-5 text-[var(--gold)] flex-shrink-0 mt-0.5" />
                  <span>Order confirmation via email</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <Footer />
    </div>
  )
}
