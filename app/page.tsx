"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ProductCard } from "@/components/product-card"
import { Button } from "@/components/ui/button"
import { testimonials, whyChooseUs } from "@/lib/dummy-data"
import { useProducts } from "@/hooks/useProducts"
import Link from "next/link"
import { motion } from "framer-motion"
import { useEffect, useState } from "react"
import { Star, Sparkles } from "lucide-react"

const fadeUp = { initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 } }
const stagger = { animate: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } } }
const spring = { type: "spring", stiffness: 120, damping: 20 }

export default function Home() {
  const { getProducts } = useProducts()
  const [featuredProducts, setFeaturedProducts] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        if (typeof getProducts !== "function") {
          setFeaturedProducts([])
          setLoading(false)
          return
        }
        const result = await getProducts({ featured: true })
        if (result.success && result.data) {
          setFeaturedProducts(result.data.slice(0, 8))
        } else {
          setFeaturedProducts([])
        }
      } catch {
        setFeaturedProducts([])
      } finally {
        setLoading(false)
      }
    }
    fetchProducts()
  }, [getProducts])

  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      <Header />

      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[var(--muted)] via-white to-[var(--nude)]/40" />
        {/* Floating animated blobs */}
        <motion.div
          className="absolute top-20 left-10 w-72 h-72 bg-[var(--gold)]/15 rounded-full blur-3xl"
          animate={{ x: [0, 20, 0], y: [0, -15, 0], scale: [1, 1.05, 1] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-20 right-10 w-96 h-96 bg-[var(--nude)]/50 rounded-full blur-3xl"
          animate={{ x: [0, -25, 0], y: [0, 20, 0], scale: [1, 1.08, 1] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute top-1/2 right-1/4 w-48 h-48 bg-[var(--gold)]/10 rounded-full blur-2xl"
          animate={{ x: [0, 15, 0], y: [0, 10, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-1/3 left-1/4 w-40 h-40 bg-[var(--nude)]/30 rounded-full blur-2xl"
          animate={{ x: [0, -10, 0], y: [0, -20, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
          <motion.div
            initial="initial"
            animate="animate"
            variants={stagger}
            className="space-y-8"
          >
            <motion.div variants={fadeUp} transition={spring} className="inline-block">
              <motion.span
                className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--gold)] bg-white/90 backdrop-blur-md px-5 py-2.5 rounded-full border border-[var(--gold)]/30 shadow-lg shadow-[var(--gold)]/5"
                whileHover={{ scale: 1.03 }}
                transition={spring}
              >
                <Sparkles className="w-4 h-4" />
                New Arrivals
              </motion.span>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              transition={spring}
              className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold mb-6"
            >
              <span className="bg-gradient-to-r from-[var(--foreground)] via-[#8B7355] to-[var(--gold)] bg-clip-text text-transparent drop-shadow-sm">
                GlowNest
              </span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              transition={spring}
              className="text-xl md:text-2xl text-[var(--muted-foreground)] mb-10 max-w-3xl mx-auto leading-relaxed font-medium"
            >
              Beauty feels like home. Discover curated skincare, makeup, haircare and fragrance.
            </motion.p>

            <motion.div
              variants={fadeUp}
              transition={spring}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            >
              <Link href="/collection">
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.98 }} transition={spring}>
                  <Button className="bg-[var(--gold)] hover:bg-[#B8962E] text-white px-10 py-5 text-lg font-semibold shadow-xl shadow-[var(--gold)]/25 hover:shadow-2xl hover:shadow-[var(--gold)]/30 border-0 transition-all duration-300">
                    Shop Now
                  </Button>
                </motion.div>
              </Link>
              <Link href="/about">
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.98 }} transition={spring}>
                  <Button variant="outline" className="border-2 border-[var(--gold)] text-[var(--gold)] hover:bg-[var(--gold)]/10 px-10 py-5 text-lg font-semibold transition-all duration-300">
                    Our Story
                  </Button>
                </motion.div>
              </Link>
            </motion.div>

            <motion.div
              variants={fadeUp}
              transition={spring}
              className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20 max-w-2xl mx-auto"
            >
              {[
                { number: "10K+", label: "Happy Customers" },
                { number: "500+", label: "Beauty Products" },
                { number: "50+", label: "Brands" },
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 + index * 0.12, ...spring }}
                  whileHover={{ y: -4 }}
                  className="text-center p-4 rounded-2xl bg-white/60 backdrop-blur-sm border border-[var(--nude)]/50"
                >
                  <div className="text-3xl font-bold text-[var(--gold)] mb-2">{stat.number}</div>
                  <div className="text-[var(--muted-foreground)] text-sm font-medium">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8, duration: 0.6 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="w-7 h-11 border-2 border-[var(--gold)]/60 rounded-full flex justify-center pt-2"
          >
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="w-1.5 h-3 bg-[var(--gold)] rounded-full"
            />
          </motion.div>
        </motion.div>
      </section>

      <section className="py-20 bg-gradient-to-r from-[var(--gold)]/5 via-[var(--gold)]/15 to-[var(--gold)]/5 relative overflow-hidden border-y border-[var(--nude)]">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23D4AF37\' fill-opacity=\'0.03\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-60" />
        <div className="relative z-10 max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ...spring }}
            viewport={{ once: true, margin: "-80px" }}
            className="text-center"
          >
            <motion.span
              className="inline-block text-4xl mb-4"
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              transition={{ delay: 0.2, ...spring }}
              viewport={{ once: true }}
            >
              ✨
            </motion.span>
            <h2 className="text-3xl md:text-5xl font-serif font-bold mb-4 text-[var(--foreground)]">
              Glow Your Way
            </h2>
            <p className="text-lg text-[var(--muted-foreground)] mb-10 max-w-2xl mx-auto leading-relaxed">
              Skincare, makeup, haircare, fragrance & accessories – all in one place.
            </p>
            <Link href="/collection">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.98 }} transition={spring}>
                <Button className="bg-[var(--gold)] hover:bg-[#B8962E] text-white px-10 py-5 font-semibold shadow-xl shadow-[var(--gold)]/25 hover:shadow-2xl transition-all duration-300">
                  Explore Collection
                </Button>
              </motion.div>
            </Link>
          </motion.div>
        </div>
      </section>

      <section className="py-24 md:py-36 bg-gradient-to-b from-[var(--muted)] to-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ...spring }}
            viewport={{ once: true, margin: "-50px" }}
            className="text-center mb-20"
          >
            <motion.span
              className="inline-block text-sm font-semibold text-[var(--gold)] bg-[var(--gold)]/10 px-5 py-2.5 rounded-full border border-[var(--gold)]/20 mb-4"
              whileHover={{ scale: 1.02 }}
              transition={spring}
            >
              ✨ Featured
            </motion.span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-6 text-[var(--foreground)]">
              Beauty Picks
            </h2>
            <p className="text-xl text-[var(--muted-foreground)] max-w-3xl mx-auto leading-relaxed">
              Handpicked skincare, makeup and fragrance for your best glow.
            </p>
          </motion.div>

          {loading ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex justify-center items-center py-16"
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                className="rounded-full h-14 w-14 border-2 border-[var(--gold)]/30 border-t-[var(--gold)]"
              />
            </motion.div>
          ) : featuredProducts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {featuredProducts.map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.08, duration: 0.5, ...spring }}
                  viewport={{ once: true, margin: "-40px" }}
                  whileHover={{ y: -8 }}
                  className="group"
                >
                  <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-[var(--nude)]/50 h-full">
                    <ProductCard
                      id={product.id}
                      slug={product.slug}
                      name={product.name}
                      price={product.price}
                      image={product.image}
                      type={product.type}
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-16"
            >
              <p className="text-[var(--muted-foreground)] text-lg">No products available yet.</p>
              <p className="text-sm text-[var(--muted-foreground)] mt-2">Check back soon for our beauty collection.</p>
            </motion.div>
          )}

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            viewport={{ once: true }}
            className="text-center mt-14"
          >
            <Link href="/collection">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.98 }} transition={spring}>
                <Button className="bg-[var(--gold)] hover:bg-[#B8962E] text-white px-10 py-6 text-lg font-semibold shadow-xl shadow-[var(--gold)]/20 hover:shadow-2xl transition-all duration-300">
                  View All Products
                </Button>
              </motion.div>
            </Link>
          </motion.div>
        </div>
      </section>

      <section className="py-24 md:py-28 bg-[var(--primary)] text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[var(--primary)]" />
        <motion.div
          className="absolute inset-0 opacity-10"
          style={{ backgroundImage: "radial-gradient(circle at 20% 50%, var(--gold) 0%, transparent 50%), radial-gradient(circle at 80% 50%, var(--gold) 0%, transparent 50%)" }}
        />
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ...spring }}
            viewport={{ once: true, margin: "-60px" }}
          >
            <h2 className="text-3xl md:text-5xl font-serif font-bold mb-4">
              Stay in the Glow
            </h2>
            <p className="text-lg text-white/90 mb-10 max-w-2xl mx-auto leading-relaxed">
              Subscribe for new arrivals, exclusive offers and beauty tips.
            </p>
            <motion.div
              className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, ...spring }}
              viewport={{ once: true }}
            >
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 px-6 py-4 rounded-full border-0 text-[var(--foreground)] placeholder-[var(--muted-foreground)] focus:outline-none focus:ring-2 focus:ring-[var(--gold)] focus:ring-offset-2 focus:ring-offset-[var(--primary)] transition-all duration-300"
              />
              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }} transition={spring}>
                <Button className="w-full sm:w-auto bg-[var(--gold)] hover:bg-[#B8962E] text-white px-8 py-4 font-semibold rounded-full shadow-xl shadow-[var(--gold)]/30 hover:shadow-2xl transition-all duration-300">
                  Subscribe
                </Button>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section className="py-24 md:py-36 bg-gradient-to-b from-white to-[var(--muted)] relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ...spring }}
            viewport={{ once: true, margin: "-50px" }}
            className="text-center mb-20"
          >
            <span className="text-sm font-semibold text-[var(--gold)] bg-[var(--gold)]/10 px-5 py-2.5 rounded-full border border-[var(--gold)]/20">
              Why GlowNest
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-6 text-[var(--foreground)] mt-4">
              The GlowNest Difference
            </h2>
            <p className="text-xl text-[var(--muted-foreground)] max-w-3xl mx-auto leading-relaxed">
              Curated beauty, trusted formulas and a premium experience – every time.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {whyChooseUs.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.5, ...spring }}
                viewport={{ once: true, margin: "-40px" }}
                whileHover={{ y: -8 }}
                className="group"
              >
                <motion.div
                  className="bg-white rounded-2xl p-8 text-center shadow-lg hover:shadow-2xl transition-all duration-300 border border-[var(--nude)]/50 h-full"
                  whileHover={{ boxShadow: "0 25px 50px -12px rgba(212, 175, 55, 0.15)" }}
                  transition={spring}
                >
                  <motion.div
                    className="w-16 h-16 bg-[var(--gold)]/10 rounded-2xl flex items-center justify-center mx-auto mb-6 text-2xl group-hover:bg-[var(--gold)]/20 transition-colors"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={spring}
                  >
                    {item.icon}
                  </motion.div>
                  <h3 className="font-serif font-bold text-xl mb-4 text-[var(--foreground)]">{item.title}</h3>
                  <p className="text-[var(--muted-foreground)] leading-relaxed">{item.description}</p>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 md:py-36 bg-[var(--muted)] border-t border-[var(--nude)] relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ...spring }}
            viewport={{ once: true, margin: "-50px" }}
            className="text-center mb-20"
          >
            <span className="text-sm font-semibold text-[var(--gold)] bg-[var(--gold)]/10 px-5 py-2.5 rounded-full border border-[var(--gold)]/20">
              ⭐ Reviews
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-6 text-[var(--foreground)] mt-4">
              What Our Customers Say
            </h2>
            <p className="text-xl text-[var(--muted-foreground)] max-w-3xl mx-auto leading-relaxed">
              Real stories from the GlowNest community.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.5, ...spring }}
                viewport={{ once: true, margin: "-40px" }}
                whileHover={{ y: -6 }}
              >
                <motion.div
                  className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-[var(--nude)]/50 h-full"
                  whileHover={{ boxShadow: "0 25px 50px -12px rgba(0,0,0,0.08)" }}
                  transition={spring}
                >
                  <div className="flex items-center gap-1 mb-6">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <motion.span
                        key={i}
                        initial={{ opacity: 0, scale: 0.5 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.1 + i * 0.05, ...spring }}
                        viewport={{ once: true }}
                      >
                        <Star className="h-6 w-6 fill-[var(--gold)] text-[var(--gold)]" />
                      </motion.span>
                    ))}
                  </div>
                  <p className="text-[var(--foreground)] mb-6 text-lg leading-relaxed">"{testimonial.text}"</p>
                  <div className="flex items-center">
                    <motion.div
                      className="w-12 h-12 bg-[var(--gold)]/20 rounded-full flex items-center justify-center mr-4 font-serif font-bold text-[var(--gold)] shrink-0"
                      whileHover={{ scale: 1.05 }}
                      transition={spring}
                    >
                      {testimonial.name.charAt(0)}
                    </motion.div>
                    <div>
                      <p className="font-semibold text-[var(--foreground)] text-lg">{testimonial.name}</p>
                      <p className="text-[var(--muted-foreground)] text-sm">Verified Customer</p>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
