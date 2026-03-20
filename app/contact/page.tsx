"use client"

import type React from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Mail, Phone, MapPin, Clock, Send, CheckCircle, MessageSquare, Globe, Award, Heart } from "lucide-react"
import { useState } from "react"
import { motion } from "framer-motion"
import { useForm } from "react-hook-form"
import { submitContactForm } from "@/lib/api"
import toast from "react-hot-toast"

interface ContactFormData {
  name: string
  email: string
  phone: string
  message: string
}

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormData>()

  const onSubmit = async (data: ContactFormData) => {
    setLoading(true)
    try {
      const result = await submitContactForm(data)
      if (result) {
        toast.success("Message sent successfully! We'll get back to you soon.")
        setSubmitted(true)
        reset()
        setTimeout(() => setSubmitted(false), 5000)
      } else {
        throw new Error("Failed to submit")
      }
    } catch (error) {
      console.error("Error submitting contact form:", error)
      toast.error("Failed to send message. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  const contactInfo = [
    {
      icon: Phone,
      title: "Phone",
      content: "03030824536",
      link: "tel:03030824536",
      color: "from-blue-500 to-blue-600",
    },
    {
      icon: Mail,
      title: "Email",
      content: "glownest.beautyproducts@gmail.com",
      link: "mailto:glownest.beautyproducts@gmail.com",
      color: "from-[var(--gold)]",
    },
    {
      icon: MapPin,
      title: "Address",
      content: "Lahore, Pakistan",
      link: "#map",
      color: "from-green-500 to-emerald-600",
    },
    {
      icon: Clock,
      title: "Business Hours",
      content: "Mon - Sat: 10:00 AM - 8:00 PM\nSun: 12:00 PM - 6:00 PM",
      link: null,
      color: "from-orange-500 to-red-600",
    },
  ]

  const features = [
    {
      icon: MessageSquare,
      title: "24/7 Support",
      description: "We're here to help you anytime",
    },
    {
      icon: Globe,
      title: "Worldwide Shipping",
      description: "We deliver to your doorstep",
    },
    {
      icon: Award,
      title: "Quality Guarantee",
      description: "100% satisfaction guaranteed",
    },
    {
      icon: Heart,
      title: "Customer First",
      description: "Your satisfaction is our priority",
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-[var(--muted)] to-white">
      <Header />

      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }} 
          animate={{ opacity: 1, y: 0 }} 
          className="text-center mb-16"
        >
          <div className="inline-block mb-4">
            <span className="text-sm font-semibold text-[var(--gold)] bg-[var(--gold)]/10 px-4 py-2 rounded-full">
              Get In Touch
            </span>
          </div>
          <h1 className="text-5xl md:text-6xl font-serif font-bold mb-6 text-gray-900">
            Contact Us
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Have a question or need assistance? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2"
          >
            <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-[var(--gold)]/10 rounded-lg flex items-center justify-center text-[var(--gold)]">
                  <Send className="w-5 h-5 text-white" />
                </div>
                <h2 className="text-2xl font-serif font-bold text-gray-900">Send us a Message</h2>
              </div>

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12"
                >
                  <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="w-10 h-10 text-green-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Thank You!</h3>
                  <p className="text-gray-600">We've received your message and will get back to you soon.</p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold mb-2 text-gray-700">Full Name *</label>
                      <Input
                        {...register("name", { required: "Name is required" })}
                        placeholder="John Doe"
                        className="w-full h-12 border-2 border-gray-200 focus:border-[var(--gold)] rounded-lg px-4"
                      />
                      {errors.name && (
                        <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-semibold mb-2 text-gray-700">Phone Number *</label>
                      <Input
                        {...register("phone", { required: "Phone is required" })}
                        type="tel"
                        placeholder="03030824536"
                        className="w-full h-12 border-2 border-gray-200 focus:border-[var(--gold)] rounded-lg px-4"
                      />
                      {errors.phone && (
                        <p className="text-red-500 text-sm mt-1">{errors.phone.message}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2 text-gray-700">Email Address *</label>
                    <Input
                      {...register("email", { 
                        required: "Email is required",
                        pattern: {
                          value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                          message: "Invalid email address"
                        }
                      })}
                      type="email"
                      placeholder="your@email.com"
                      className="w-full h-12 border-2 border-gray-200 focus:border-[var(--gold)] rounded-lg px-4"
                    />
                    {errors.email && (
                      <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2 text-gray-700">Message *</label>
                    <textarea
                      {...register("message", { required: "Message is required", minLength: { value: 10, message: "Message must be at least 10 characters" } })}
                      rows={6}
                      placeholder="Tell us how we can help you..."
                      className="w-full px-4 py-3 border-2 border-gray-200 focus:border-[var(--gold)] rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-[var(--gold)]/20"
                    />
                    {errors.message && (
                      <p className="text-red-500 text-sm mt-1">{errors.message.message}</p>
                    )}
                  </div>

                  <Button 
                    type="submit" 
                    disabled={loading}
                    className="w-full bg-[var(--gold)] hover:bg-[var(--gold)]/90 text-white py-6 text-lg font-semibold shadow-lg hover:shadow-xl transition-all"
                  >
                    {loading ? (
                      <>
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="w-5 h-5 mr-2" />
                        Send Message
                      </>
                    )}
                  </Button>
                </form>
              )}
            </div>
          </motion.div>

          {/* Contact Information */}
          <div className="space-y-6">
            {contactInfo.map((item, index) => {
              const Icon = item.icon
              const content = (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                  className="bg-white rounded-2xl p-6 shadow-md border border-gray-100 hover:shadow-xl transition-all duration-300 group cursor-pointer"
                >
                  <div className={`w-12 h-12 bg-gradient-to-br ${item.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="font-serif font-bold text-lg text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-gray-600 whitespace-pre-line">{item.content}</p>
                </motion.div>
              )
              
              return item.link ? (
                <a key={index} href={item.link} className="block">
                  {content}
                </a>
              ) : (
                content
              )
            })}
          </div>
        </div>

        {/* Features Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
        >
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className="bg-white rounded-2xl p-6 text-center border border-[var(--nude)] hover:shadow-lg transition-all duration-300 group"
              >
                <div className="w-16 h-16 bg-[var(--gold)]/10 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform text-[var(--gold)]">
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="font-bold text-lg text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-sm text-gray-600">{feature.description}</p>
              </motion.div>
            )
          })}
        </motion.div>

        {/* Map Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden"
          id="map"
        >
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-2xl font-serif font-bold text-gray-900 flex items-center gap-3">
              <MapPin className="w-6 h-6 text-[var(--gold)]" />
              Visit Our Store
            </h2>
            <p className="text-gray-600 mt-2">Lahore, Pakistan</p>
          </div>
          <div className="h-96 w-full">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3401.5234567890!2d74.3587!3d31.5204!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzHCsDMxJzEyLjEiTiA3NMKwMjEnMzEuMiJF!5e0!3m2!1sen!2s!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full"
            />
          </div>
        </motion.div>
      </div>

      <Footer />
    </div>
  )
}
