"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { useCart } from "@/context/cart-context"
import { useProducts } from "@/hooks/useProducts"
import { Heart, Share2, ShoppingCart, Check, Star, Truck, Shield, RotateCcw } from "lucide-react"
import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { useParams } from "next/navigation"
import Script from "next/script"

const CATEGORY_DISPLAY: Record<string, string> = {
  women: "Skincare",
  men: "Makeup",
  kids: "Haircare",
  skincare: "Skincare",
  makeup: "Makeup",
  haircare: "Haircare",
  fragrance: "Fragrance",
  accessories: "Accessories",
}

function getCategoryDisplay(category: string) {
  if (!category) return "—"
  const key = (category || "").toLowerCase()
  return CATEGORY_DISPLAY[key] || (key.charAt(0).toUpperCase() + key.slice(1))
}

export default function ProductPage() {
  const params = useParams()
  const productSlug = params.slug as string
  const { getProductBySlug } = useProducts()
  const { addItem } = useCart()
  const [product, setProduct] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [quantity, setQuantity] = useState(1)
  const [isWishlisted, setIsWishlisted] = useState(false)
  const [addedToCart, setAddedToCart] = useState(false)

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        console.log('Product page: Fetching product with slug:', productSlug)
        const result = await getProductBySlug(productSlug)
        console.log('Product page: getProductBySlug result:', result)
        
        if (result.success && result.data) {
          setProduct(result.data)
        } else {
          console.error('Product not found:', result.error)
          setProduct(null)
        }
      } catch (error) {
        console.error('Error fetching product:', error)
        setProduct(null)
      } finally {
        setLoading(false)
      }
    }

    if (productSlug) {
      fetchProduct()
    }
  }, [productSlug, getProductBySlug])

  const handleAddToCart = () => {
    if (!product) return
    
    addItem({
      productId: product.id,
      name: product.name,
      price: product.price,
      quantity,
      image: product.image,
    })
    
    setAddedToCart(true)
    setTimeout(() => setAddedToCart(false), 3000)
  }

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: product.name,
          text: product.description,
          url: window.location.href,
        })
      } catch (err) {
        console.log('Error sharing:', err)
      }
    } else {
      navigator.clipboard.writeText(window.location.href)
      alert('Link copied to clipboard!')
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-white">
        <Header />
        <div className="max-w-7xl mx-auto px-4 py-12 text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
          <p className="mt-4 text-muted-foreground">Loading product...</p>
        </div>
        <Footer />
      </div>
    )
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-white">
        <Header />
        <div className="max-w-7xl mx-auto px-4 py-12 text-center">
          <h1 className="text-2xl font-serif font-bold mb-4 text-[var(--foreground)]">Product not found</h1>
          <p className="text-[var(--muted-foreground)] mb-8">The product you're looking for doesn't exist or has been removed.</p>
          <Button onClick={() => window.history.back()} variant="outline">
            Go Back
          </Button>
        </div>
        <Footer />
      </div>
    )
  }

  const jsonLd = product ? {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image: product.image,
    sku: product.id?.substring(0, 8)?.toUpperCase(),
    brand: { "@type": "Brand", name: "GlowNest" },
    offers: {
      "@type": "Offer",
      url: typeof window !== "undefined" ? window.location.href : "",
      priceCurrency: "PKR",
      price: product.price,
      availability: product.in_stock ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
      seller: { "@type": "Organization", name: "GlowNest" },
    },
    aggregateRating: { "@type": "AggregateRating", ratingValue: "4.8", reviewCount: "127" },
    category: product.collection || product.category,
  } : null

  return (
    <div className="min-h-screen bg-gray-50">
      {/* JSON-LD Structured Data for SEO */}
      {jsonLd && (
        <Script
          id="product-jsonld"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      )}
      <Header />

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <nav className="py-6 text-sm text-[var(--muted-foreground)]">
          <ol className="flex items-center space-x-2">
            <li><a href="/" className="hover:text-[var(--gold)]">Home</a></li>
            <li>/</li>
            <li><a href={`/collection?category=${product.category}`} className="hover:text-[var(--gold)] capitalize">{product.collection || product.category}</a></li>
            <li>/</li>
            <li className="text-gray-900 font-medium line-clamp-1">{product.name}</li>
          </ol>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 pb-12">
          {/* Product Image */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-4"
          >
            <div className="bg-white rounded-2xl overflow-hidden shadow-lg aspect-square relative">
              <img 
                src={product.image || "/placeholder.svg"} 
                alt={product.name} 
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 right-4">
                <button
                  onClick={() => setIsWishlisted(!isWishlisted)}
                  className="w-12 h-12 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg hover:bg-white transition-colors"
                >
                  <Heart className={`w-6 h-6 ${isWishlisted ? "fill-red-500 text-red-500" : "text-gray-600"}`} />
                </button>
              </div>
            </div>

          </motion.div>

          {/* Product Details */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }} 
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <div className="inline-block bg-[var(--gold)]/10 px-4 py-2 rounded-full border border-[var(--gold)]/20">
              <span className="text-sm font-semibold text-[var(--gold)] capitalize">
                {product.collection || (product.type === "dress" ? "Skincare" : product.type === "jacket" ? "Makeup" : product.type === "tshirt" ? "Haircare" : product.type === "handbag" ? "Fragrance" : "Accessories")}
              </span>
            </div>

            {/* Product Name */}
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-gray-900">{product.name}</h1>

            {/* Rating & Reviews */}
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <span className="text-sm text-gray-600">(4.8) · 127 reviews</span>
            </div>

            <div className="flex items-baseline space-x-3">
              <p className="text-4xl font-bold text-[var(--gold)]">Rs. {product.price.toLocaleString()}</p>
              <p className="text-lg text-gray-500 line-through">Rs. {(product.price * 1.2).toLocaleString()}</p>
              <span className="text-sm font-semibold text-green-600 bg-green-100 px-2 py-1 rounded">20% OFF</span>
            </div>

            <div className="prose max-w-none">
              <p className="text-[var(--foreground)] text-lg leading-relaxed">{product.description}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
              <div className="p-4 rounded-xl bg-[var(--muted)] border border-[var(--nude)]/50">
                <h4 className="font-semibold text-[var(--foreground)] mb-2">Benefits</h4>
                <p className="text-sm text-[var(--muted-foreground)]">Formulated for visible results. Suitable for daily use. Dermatologist-tested where applicable.</p>
              </div>
              <div className="p-4 rounded-xl bg-[var(--muted)] border border-[var(--nude)]/50">
                <h4 className="font-semibold text-[var(--foreground)] mb-2">How to Use</h4>
                <p className="text-sm text-[var(--muted-foreground)]">Apply as directed. Store in a cool, dry place. Patch test recommended for sensitive skin.</p>
              </div>
            </div>

            {/* Quantity */}
            <div>
              <h3 className="font-semibold text-lg mb-3">Quantity</h3>
              <div className="flex items-center gap-4 w-fit">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-12 h-12 border-2 border-gray-300 rounded-lg hover:bg-gray-100 transition-colors font-bold text-xl"
                >
                  −
                </button>
                <span className="text-2xl font-semibold w-12 text-center">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-12 h-12 border-2 border-gray-300 rounded-lg hover:bg-gray-100 transition-colors font-bold text-xl"
                >
                  +
                </button>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-4 pt-4">
              <Button
                onClick={handleAddToCart}
                disabled={addedToCart || !product.in_stock}
                className="flex-1 bg-[var(--gold)] hover:bg-[var(--gold)]/90 text-white py-6 text-lg font-semibold shadow-lg hover:shadow-xl transition-all"
              >
                {addedToCart ? (
                  <>
                    <Check className="w-5 h-5 mr-2" />
                    Added to Cart
                  </>
                ) : (
                  <>
                    <ShoppingCart className="w-5 h-5 mr-2" />
                    Add to Cart
                  </>
                )}
              </Button>
              <button
                onClick={handleShare}
                className="px-6 py-3 border-2 border-[var(--gold)] rounded-lg hover:bg-[var(--gold)]/10 transition-colors"
              >
                <Share2 className="w-6 h-6 text-[var(--gold)]" />
              </button>
            </div>

            {/* Stock Status */}
            <div className={`p-4 rounded-lg ${product.in_stock ? 'bg-green-50 border border-green-200' : 'bg-red-50 border border-red-200'}`}>
              <p className={`font-semibold ${product.in_stock ? 'text-green-700' : 'text-red-700'}`}>
                {product.in_stock ? '✓ In Stock - Ready to Ship' : '✗ Out of Stock'}
              </p>
            </div>

            {/* Features */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-6 border-t">
              <div className="flex items-start space-x-3">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <Truck className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-sm">Free Shipping</h4>
                  <p className="text-xs text-gray-600">On orders over Rs. 5000</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="p-2 bg-green-100 rounded-lg">
                  <RotateCcw className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-sm">Easy Returns</h4>
                  <p className="text-xs text-gray-600">30-day return policy</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="p-2 bg-[var(--gold)]/10 rounded-lg">
                  <Shield className="w-5 h-5 text-[var(--gold)]" />
                </div>
                <div>
                  <h4 className="font-semibold text-sm">Secure Payment</h4>
                  <p className="text-xs text-gray-600">100% secure checkout</p>
                </div>
              </div>
            </div>

            {/* Product Info */}
            <div className="border-t pt-6 space-y-4">
              <div className="flex justify-between py-2 border-b">
                <span className="text-gray-600">Category</span>
                <span className="font-semibold">{getCategoryDisplay(product.category)}</span>
              </div>
              <div className="flex justify-between py-2 border-b">
                <span className="text-gray-600">Collection</span>
                <span className="font-semibold">
                  {product.collection && CATEGORY_DISPLAY[product.collection.toLowerCase()]
                    ? getCategoryDisplay(product.collection)
                    : product.collection && product.collection.length <= 30
                      ? product.collection
                      : getCategoryDisplay(product.category)}
                </span>
              </div>
              <div className="flex justify-between py-2">
                <span className="text-gray-600">SKU</span>
                <span className="font-semibold">{product.id?.substring(0, 8).toUpperCase() || "—"}</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <Footer />
    </div>
  )
}

