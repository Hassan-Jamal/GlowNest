"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ProductCard } from "@/components/product-card"
import { useProducts } from "@/hooks/useProducts"
import { useState, useEffect, useMemo, Suspense } from "react"
import { useSearchParams } from "next/navigation"
import { motion } from "framer-motion"

type CategoryKey = "skincare" | "makeup" | "haircare" | "fragrance" | "accessories"

const BEAUTY_CATEGORIES: { key: CategoryKey; label: string; value: string; legacyValues?: string[] }[] = [
  { key: "skincare", label: "Skincare", value: "skincare", legacyValues: ["women"] },
  { key: "makeup", label: "Makeup", value: "makeup", legacyValues: ["men"] },
  { key: "haircare", label: "Haircare", value: "haircare", legacyValues: ["kids"] },
  { key: "fragrance", label: "Fragrance", value: "fragrance", legacyValues: [] },
  { key: "accessories", label: "Accessories", value: "accessories", legacyValues: [] },
]

const VALID_CATEGORY_KEYS: CategoryKey[] = ["skincare", "makeup", "haircare", "fragrance", "accessories"]

function CollectionContent() {
  const searchParams = useSearchParams()
  const categoryParam = searchParams.get("category") as CategoryKey | null
  const initialTab = categoryParam && VALID_CATEGORY_KEYS.includes(categoryParam) ? categoryParam : "skincare"
  const [activeTab, setActiveTab] = useState<CategoryKey>(initialTab)
  const [products, setProducts] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const { getProducts } = useProducts()

  useEffect(() => {
    if (categoryParam && VALID_CATEGORY_KEYS.includes(categoryParam)) {
      setActiveTab(categoryParam)
    }
  }, [categoryParam])

  const activeConfig = BEAUTY_CATEGORIES.find((c) => c.key === activeTab)

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        if (typeof getProducts !== "function") {
          setProducts([])
          setLoading(false)
          return
        }
        const result = await getProducts()
        if (result.success && result.data) {
          setProducts(result.data)
        } else {
          setProducts([])
        }
      } catch {
        setProducts([])
      } finally {
        setLoading(false)
      }
    }
    fetchProducts()
  }, [getProducts])

  const filteredProducts = useMemo(() => {
    if (!activeConfig) return products
    const matchCategory = (p: any) => {
      const cat = (p.category || "").toLowerCase()
      if (cat === activeConfig.value) return true
      if (activeConfig.legacyValues?.includes(cat)) return true
      if (activeConfig.key === "fragrance" && (p.collection || "").toLowerCase().includes("fragrance")) return true
      return false
    }
    return products.filter(matchCategory)
  }, [products, activeConfig])

  return (
    <div className="min-h-screen bg-white">
      <Header />

      <div className="max-w-7xl mx-auto px-4 py-12">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
          <h1 className="text-4xl font-serif font-bold mb-4 text-[var(--foreground)]">Our Beauty Collection</h1>
          <p className="text-[var(--muted-foreground)] text-lg">
            Skincare, makeup, haircare, fragrance and accessories – curated for you.
          </p>
        </motion.div>

        <div className="flex flex-wrap gap-3 mb-12 justify-center">
          {BEAUTY_CATEGORIES.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`px-6 py-3 rounded-xl font-semibold transition-all ${
                activeTab === tab.key
                  ? "bg-[var(--gold)] text-white shadow-custom-md"
                  : "bg-[var(--muted)] text-[var(--foreground)] hover:bg-[var(--gold)]/10 hover:text-[var(--gold)]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="flex justify-center items-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-2 border-[var(--gold)] border-t-transparent" />
          </div>
        ) : filteredProducts.length > 0 ? (
          <motion.div
            key={activeTab}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
          >
            {filteredProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <ProductCard
                  id={product.id}
                  slug={product.slug}
                  name={product.name}
                  price={product.price}
                  image={product.image}
                  type={product.type}
                />
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <div className="text-center py-12">
            <p className="text-[var(--muted-foreground)] text-lg">
              No {activeConfig?.label.toLowerCase()} products at the moment.
            </p>
            <p className="text-sm text-[var(--muted-foreground)] mt-2">Check back soon for new arrivals.</p>
          </div>
        )}
      </div>

      <Footer />
    </div>
  )
}

function CollectionPageFallback() {
  return (
    <div className="min-h-screen bg-white flex items-center justify-center">
      <div className="animate-spin rounded-full h-12 w-12 border-2 border-[var(--gold)] border-t-transparent" />
    </div>
  )
}

export default function CollectionPage() {
  return (
    <Suspense fallback={<CollectionPageFallback />}>
      <CollectionContent />
    </Suspense>
  )
}
