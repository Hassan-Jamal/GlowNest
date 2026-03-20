"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { 
  Settings, 
  Save,
  User,
  Bell,
  Shield,
  Palette,
  Globe,
  Mail,
  Phone,
  MapPin,
  CreditCard,
  Database,
  Key,
  Eye,
  EyeOff
} from "lucide-react"
import { Button } from "@/components/ui/button"
import toast from "react-hot-toast"

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("general")
  const [showPassword, setShowPassword] = useState(false)
  const [settings, setSettings] = useState({
    // General Settings
    storeName: "GlowNest",
    storeDescription: "Beauty feels like home. Premium skincare, makeup, haircare and fragrance.",
    storeEmail: "glownest.beautyproducts@gmail.com",
    storePhone: "03030824536",
    storeAddress: "Lahore, Pakistan",
    
    // Appearance Settings
    primaryColor: "#D4AF37",
    secondaryColor: "#E8E0D5",
    logoUrl: "/logo.png",
    faviconUrl: "/favicon.ico",
    
    // Notification Settings
    emailNotifications: true,
    smsNotifications: false,
    orderNotifications: true,
    inventoryNotifications: true,
    marketingEmails: false,
    
    // Security Settings
    twoFactorAuth: false,
    sessionTimeout: 30,
    passwordExpiry: 90,
    
    // Payment Settings
    stripeEnabled: true,
    paypalEnabled: false,
    codEnabled: true,
    currency: "PKR",
    
    // Shipping Settings
    freeShippingThreshold: 5000,
    shippingRate: 500,
    processingTime: 2,
    
    // SEO Settings
    metaTitle: "GlowNest – Beauty feels like home",
    metaDescription: "Premium beauty and skincare. Skincare, makeup, haircare, fragrance and accessories.",
    metaKeywords: "beauty, skincare, makeup, haircare, fragrance, GlowNest"
  })

  const tabs = [
    { id: "general", name: "General", icon: Settings },
    { id: "appearance", name: "Appearance", icon: Palette },
    { id: "notifications", name: "Notifications", icon: Bell },
    { id: "security", name: "Security", icon: Shield },
    { id: "payment", name: "Payment", icon: CreditCard },
    { id: "shipping", name: "Shipping", icon: Globe },
    { id: "seo", name: "SEO", icon: Database },
  ]

  const handleSave = () => {
    toast.success("Settings saved successfully!")
  }

  const handleInputChange = (field: string, value: any) => {
    setSettings(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const inputClass = "w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[var(--gold)] focus:border-[var(--gold)]"
  const toggleClass = "w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-[var(--gold)]/30 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[var(--gold)]"

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Settings</h1>
          <p className="text-sm text-gray-600">Manage your GlowNest store settings and preferences</p>
        </div>
        <Button
          onClick={handleSave}
          className="bg-[var(--gold)] hover:bg-[var(--gold)]/90 text-white font-semibold px-6 rounded-xl focus:ring-2 focus:ring-[var(--gold)] focus:ring-offset-2"
        >
          <Save className="w-4 h-4 mr-2" />
          Save Changes
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Settings Navigation */}
        <div className="lg:col-span-1">
          <nav className="space-y-2 bg-white rounded-2xl p-2 shadow-md border border-[var(--nude)]">
            {tabs.map((tab) => {
              const Icon = tab.icon
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center px-4 py-3 text-sm font-medium rounded-xl transition-colors ${
                    activeTab === tab.id
                      ? "bg-[var(--gold)]/10 text-[var(--gold)] border border-[var(--gold)]/30"
                      : "text-gray-600 hover:bg-[var(--muted)] border border-transparent"
                  }`}
                >
                  <Icon className="w-5 h-5 mr-3 shrink-0" />
                  {tab.name}
                </button>
              )
            })}
          </nav>
        </div>

        {/* Settings Content */}
        <div className="lg:col-span-3">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
            className="bg-white rounded-2xl shadow-md border border-[var(--nude)] p-6"
          >
            {/* General Settings */}
            {activeTab === "general" && (
              <div className="space-y-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-6">General Settings</h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Store Name</label>
                    <input
                      type="text"
                      value={settings.storeName}
                      onChange={(e) => handleInputChange("storeName", e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Store Email</label>
                    <input
                      type="email"
                      value={settings.storeEmail}
                      onChange={(e) => handleInputChange("storeEmail", e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Store Phone</label>
                    <input
                      type="tel"
                      value={settings.storePhone}
                      onChange={(e) => handleInputChange("storePhone", e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Currency</label>
                    <select
                      value={settings.currency}
                      onChange={(e) => handleInputChange("currency", e.target.value)}
                      className={inputClass}
                    >
                      <option value="PKR">PKR - Pakistani Rupee</option>
                      <option value="USD">USD - US Dollar</option>
                      <option value="EUR">EUR - Euro</option>
                    </select>
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Store Description</label>
                  <textarea
                    value={settings.storeDescription}
                    onChange={(e) => handleInputChange("storeDescription", e.target.value)}
                    rows={4}
                    className={inputClass}
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Store Address</label>
                  <textarea
                    value={settings.storeAddress}
                    onChange={(e) => handleInputChange("storeAddress", e.target.value)}
                    rows={3}
                    className={inputClass}
                  />
                </div>
              </div>
            )}

            {/* Appearance Settings */}
            {activeTab === "appearance" && (
              <div className="space-y-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-6">Appearance Settings</h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Primary Color</label>
                    <div className="flex items-center space-x-3">
                      <input
                        type="color"
                        value={settings.primaryColor}
                        onChange={(e) => handleInputChange("primaryColor", e.target.value)}
                        className="w-12 h-12 border border-gray-300 rounded-lg cursor-pointer"
                      />
                      <input
                        type="text"
                        value={settings.primaryColor}
                        onChange={(e) => handleInputChange("primaryColor", e.target.value)}
                        className={"flex-1 px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[var(--gold)] focus:border-[var(--gold)]"}
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Secondary Color</label>
                    <div className="flex items-center space-x-3">
                      <input
                        type="color"
                        value={settings.secondaryColor}
                        onChange={(e) => handleInputChange("secondaryColor", e.target.value)}
                        className="w-12 h-12 border border-gray-300 rounded-lg cursor-pointer"
                      />
                      <input
                        type="text"
                        value={settings.secondaryColor}
                        onChange={(e) => handleInputChange("secondaryColor", e.target.value)}
                        className={"flex-1 px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[var(--gold)] focus:border-[var(--gold)]"}
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Logo URL</label>
                    <input
                      type="url"
                      value={settings.logoUrl}
                      onChange={(e) => handleInputChange("logoUrl", e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Favicon URL</label>
                    <input
                      type="url"
                      value={settings.faviconUrl}
                      onChange={(e) => handleInputChange("faviconUrl", e.target.value)}
                      className={inputClass}
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Notification Settings */}
            {activeTab === "notifications" && (
              <div className="space-y-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-6">Notification Settings</h2>
                
                <div className="space-y-4">
                  {[
                    { key: "emailNotifications", label: "Email Notifications", description: "Receive notifications via email" },
                    { key: "smsNotifications", label: "SMS Notifications", description: "Receive notifications via SMS" },
                    { key: "orderNotifications", label: "Order Notifications", description: "Get notified about new orders" },
                    { key: "inventoryNotifications", label: "Inventory Notifications", description: "Get notified about low stock" },
                    { key: "marketingEmails", label: "Marketing Emails", description: "Receive promotional emails" },
                  ].map((item) => (
                    <div key={item.key} className="flex items-center justify-between p-4 bg-[var(--muted)] rounded-xl border border-[var(--nude)]">
                      <div>
                        <h3 className="text-sm font-medium text-gray-900">{item.label}</h3>
                        <p className="text-sm text-gray-500">{item.description}</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          checked={settings[item.key as keyof typeof settings] as boolean}
                          onChange={(e) => handleInputChange(item.key, e.target.checked)}
                          className="sr-only peer"
                        />
                        <div className={toggleClass}></div>
                      </label>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Security Settings */}
            {activeTab === "security" && (
              <div className="space-y-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-6">Security Settings</h2>
                
                <div className="space-y-6">
                  <div className="flex items-center justify-between p-4 bg-[var(--muted)] rounded-xl border border-[var(--nude)]">
                    <div>
                      <h3 className="text-sm font-medium text-gray-900">Two-Factor Authentication</h3>
                      <p className="text-sm text-gray-500">Add an extra layer of security to your account</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={settings.twoFactorAuth}
                        onChange={(e) => handleInputChange("twoFactorAuth", e.target.checked)}
                        className="sr-only peer"
                      />
                      <div className={toggleClass}></div>
                    </label>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Session Timeout (minutes)</label>
                      <input
                        type="number"
                        value={settings.sessionTimeout}
                        onChange={(e) => handleInputChange("sessionTimeout", parseInt(e.target.value))}
                        className={inputClass}
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Password Expiry (days)</label>
                      <input
                        type="number"
                        value={settings.passwordExpiry}
                        onChange={(e) => handleInputChange("passwordExpiry", parseInt(e.target.value))}
                        className={inputClass}
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Change Password</label>
                    <div className="space-y-4">
                      <input
                        type={showPassword ? "text" : "password"}
                        placeholder="Current Password"
                        className={inputClass}
                      />
                      <div className="relative">
                        <input
                          type={showPassword ? "text" : "password"}
                          placeholder="New Password"
                          className="w-full px-4 py-3 pr-12 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[var(--gold)] focus:border-[var(--gold)]"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-1/2 transform -translate-y-1/2"
                        >
                          {showPassword ? <EyeOff className="w-5 h-5 text-gray-400" /> : <Eye className="w-5 h-5 text-gray-400" />}
                        </button>
                      </div>
                      <input
                        type={showPassword ? "text" : "password"}
                        placeholder="Confirm New Password"
                        className={inputClass}
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Payment Settings */}
            {activeTab === "payment" && (
              <div className="space-y-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-6">Payment Settings</h2>
                
                <div className="space-y-4">
                  {[
                    { key: "stripeEnabled", label: "Stripe", description: "Accept credit card payments via Stripe" },
                    { key: "paypalEnabled", label: "PayPal", description: "Accept payments via PayPal" },
                    { key: "codEnabled", label: "Cash on Delivery", description: "Accept cash payments on delivery" },
                  ].map((item) => (
                    <div key={item.key} className="flex items-center justify-between p-4 bg-[var(--muted)] rounded-xl border border-[var(--nude)]">
                      <div>
                        <h3 className="text-sm font-medium text-gray-900">{item.label}</h3>
                        <p className="text-sm text-gray-500">{item.description}</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          checked={settings[item.key as keyof typeof settings] as boolean}
                          onChange={(e) => handleInputChange(item.key, e.target.checked)}
                          className="sr-only peer"
                        />
                        <div className={toggleClass}></div>
                      </label>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Shipping Settings */}
            {activeTab === "shipping" && (
              <div className="space-y-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-6">Shipping Settings</h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Free Shipping Threshold (Rs.)</label>
                    <input
                      type="number"
                      value={settings.freeShippingThreshold}
                      onChange={(e) => handleInputChange("freeShippingThreshold", parseInt(e.target.value))}
                      className={inputClass}
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Shipping Rate (Rs.)</label>
                    <input
                      type="number"
                      value={settings.shippingRate}
                      onChange={(e) => handleInputChange("shippingRate", parseInt(e.target.value))}
                      className={inputClass}
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Processing Time (days)</label>
                    <input
                      type="number"
                      value={settings.processingTime}
                      onChange={(e) => handleInputChange("processingTime", parseInt(e.target.value))}
                      className={inputClass}
                    />
                  </div>
                </div>
              </div>
            )}

            {/* SEO Settings */}
            {activeTab === "seo" && (
              <div className="space-y-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-6">SEO Settings</h2>
                
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Meta Title</label>
                    <input
                      type="text"
                      value={settings.metaTitle}
                      onChange={(e) => handleInputChange("metaTitle", e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Meta Description</label>
                    <textarea
                      value={settings.metaDescription}
                      onChange={(e) => handleInputChange("metaDescription", e.target.value)}
                      rows={3}
                      className={inputClass}
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Meta Keywords</label>
                    <input
                      type="text"
                      value={settings.metaKeywords}
                      onChange={(e) => handleInputChange("metaKeywords", e.target.value)}
                      className={inputClass}
                    />
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  )
}
