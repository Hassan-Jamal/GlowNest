"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { Heart, Award, Target, Users, TrendingUp, Shield, Sparkles, Star, CheckCircle, Leaf, Droplets } from "lucide-react"
import Link from "next/link"

export default function AboutPage() {
  const stats = [
    { number: "10K+", label: "Happy Customers", icon: Users },
    { number: "500+", label: "Beauty Products", icon: Award },
    { number: "50+", label: "Brand Partners", icon: TrendingUp },
    { number: "15+", label: "Years of Care", icon: Star },
  ]

  const values = [
    { icon: Heart, title: "Customer First", description: "Your satisfaction is our priority. We ensure the best beauty shopping experience.", color: "bg-[var(--gold)]/15 text-[var(--gold)]" },
    { icon: Award, title: "Quality Assured", description: "Every product is curated for premium quality and real results.", color: "bg-[var(--gold)]/15 text-[var(--gold)]" },
    { icon: Shield, title: "Trust & Reliability", description: "Built on trust, transparency, and reliable service.", color: "bg-[var(--gold)]/15 text-[var(--gold)]" },
    { icon: Sparkles, title: "Innovation", description: "We bring you the latest in skincare, makeup, and fragrance.", color: "bg-[var(--gold)]/15 text-[var(--gold)]" },
  ]

  const milestones = [
    { year: "2009", title: "Founded", description: "Started as a small beauty boutique in Lahore" },
    { year: "2015", title: "Expansion", description: "Grew our range of skincare and makeup" },
    { year: "2020", title: "Online Launch", description: "Launched GlowNest e-commerce" },
    { year: "2024", title: "Today", description: "Serving thousands with curated beauty" },
  ]

  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero */}
      <section className="relative min-h-[55vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-[var(--muted)] via-white to-[var(--nude)]/40">
        <div className="absolute inset-0">
          <div className="absolute top-20 right-10 w-80 h-80 bg-[var(--gold)]/10 rounded-full blur-3xl" />
          <div className="absolute bottom-20 left-10 w-72 h-72 bg-[var(--nude)]/50 rounded-full blur-3xl" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 text-center py-16">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <span className="inline-block text-sm font-semibold text-[var(--gold)] bg-white/90 px-4 py-2 rounded-full border border-[var(--gold)]/30 shadow-sm mb-6">
              Our Story
            </span>
            <h1 className="text-5xl md:text-6xl font-serif font-bold text-[var(--foreground)] mb-5">
              About GlowNest
            </h1>
            <p className="text-xl text-[var(--muted-foreground)] max-w-2xl mx-auto leading-relaxed">
              Beauty feels like home. Curated skincare, makeup, haircare and fragrance for everyone who cares about quality.
            </p>
          </motion.div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 py-16">
        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20"
        >
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.08, duration: 0.4 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl p-6 text-center shadow-md border border-[var(--nude)]/60 hover:shadow-lg hover:border-[var(--gold)]/30 transition-all duration-300"
              >
                <div className="w-12 h-12 bg-[var(--gold)]/15 rounded-xl flex items-center justify-center mx-auto mb-4 text-[var(--gold)]">
                  <Icon className="w-6 h-6" />
                </div>
                <div className="text-3xl font-bold text-[var(--foreground)] mb-1">{stat.number}</div>
                <div className="text-sm text-[var(--muted-foreground)]">{stat.label}</div>
              </motion.div>
            )
          })}
        </motion.div>

        {/* Story + Beauty image */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="relative rounded-2xl overflow-hidden shadow-xl border border-[var(--nude)]/50 aspect-[4/3] bg-[var(--muted)]"
          >
            <img
              src="https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800&q=80"
              alt="GlowNest – Premium beauty and skincare products"
              className="absolute inset-0 w-full h-full object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
              <p className="text-sm font-semibold">Skincare · Makeup · Haircare · Fragrance</p>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="flex flex-col justify-center"
          >
            <span className="text-sm font-semibold text-[var(--gold)] bg-[var(--gold)]/10 px-4 py-2 rounded-full w-fit mb-4">
              Our Journey
            </span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6 text-[var(--foreground)]">Our Story</h2>
            <div className="space-y-4 text-[var(--muted-foreground)] leading-relaxed">
              <p>
                GlowNest was founded to bring premium beauty and skincare to everyone who values self-care and quality. From a small beauty boutique to a trusted name in skincare, makeup, haircare and fragrance.
              </p>
              <p>
                We believe everyone deserves to feel confident in their skin. Our range is chosen for quality, efficacy and a premium experience.
              </p>
              <p>
                Today we continue our commitment to quality and customer satisfaction, serving thousands with our curated beauty collection.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Mission, Vision, Values */}
        <div className="mb-20">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="text-sm font-semibold text-[var(--gold)] bg-[var(--gold)]/10 px-4 py-2 rounded-full">
              Our Foundation
            </span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold mt-4 mb-3 text-[var(--foreground)]">Mission, Vision & Values</h2>
            <p className="text-lg text-[var(--muted-foreground)] max-w-xl mx-auto">
              The principles that guide everything we do
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {[
              { icon: Target, title: "Our Mission", description: "To provide premium beauty that empowers everyone to feel confident and cared for." },
              { icon: TrendingUp, title: "Our Vision", description: "To be the go-to beauty destination for quality, elegance and exceptional service." },
              { icon: Heart, title: "Our Values", description: "Quality, innovation, authenticity and putting the customer first." },
            ].map((item, index) => {
              const Icon = item.icon
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.4 }}
                  viewport={{ once: true }}
                  className="bg-white rounded-2xl p-8 shadow-md border border-[var(--nude)]/60 hover:shadow-lg hover:border-[var(--gold)]/30 transition-all duration-300 text-center"
                >
                  <div className="w-14 h-14 bg-[var(--gold)]/15 rounded-2xl flex items-center justify-center mx-auto mb-5 text-[var(--gold)]">
                    <Icon className="w-7 h-7" />
                  </div>
                  <h3 className="text-xl font-serif font-bold mb-3 text-[var(--foreground)]">{item.title}</h3>
                  <p className="text-[var(--muted-foreground)] leading-relaxed">{item.description}</p>
                </motion.div>
              )
            })}
          </div>
        </div>

        {/* Core Values */}
        <div className="mb-20">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-3 text-[var(--foreground)]">What Makes GlowNest Different</h2>
            <p className="text-lg text-[var(--muted-foreground)] max-w-xl mx-auto">
              Clean, curated and customer-first
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => {
              const Icon = value.icon
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.08, duration: 0.4 }}
                  viewport={{ once: true }}
                  className="bg-white rounded-2xl p-6 border border-[var(--nude)]/60 hover:shadow-lg hover:border-[var(--gold)]/30 transition-all duration-300 group"
                >
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${value.color} group-hover:scale-105 transition-transform`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-bold text-lg text-[var(--foreground)] mb-2">{value.title}</h3>
                  <p className="text-sm text-[var(--muted-foreground)] leading-relaxed">{value.description}</p>
                </motion.div>
              )
            })}
          </div>
        </div>

        {/* Timeline */}
        <div className="mb-20">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="text-sm font-semibold text-[var(--gold)] bg-[var(--gold)]/10 px-4 py-2 rounded-full">
              Milestones
            </span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold mt-4 mb-3 text-[var(--foreground)]">Our Journey</h2>
            <p className="text-lg text-[var(--muted-foreground)] max-w-xl mx-auto">
              Key moments in our growth
            </p>
          </motion.div>

          <div className="relative">
            <div className="absolute left-1/2 -translate-x-1/2 w-0.5 h-full bg-[var(--gold)]/30 hidden lg:block rounded-full" />
            <div className="space-y-10">
              {milestones.map((milestone, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -24 : 24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4 }}
                  viewport={{ once: true }}
                  className={`flex flex-col lg:flex-row items-center gap-8 ${index % 2 === 0 ? "lg:flex-row-reverse" : ""}`}
                >
                  <div className="lg:w-1/2">
                    <div className="bg-white rounded-2xl p-6 shadow-md border border-[var(--nude)]/60 hover:shadow-lg hover:border-[var(--gold)]/30 transition-all">
                      <div className="flex items-center gap-4 mb-3">
                        <div className="w-12 h-12 bg-[var(--gold)]/15 rounded-xl flex items-center justify-center flex-shrink-0 text-[var(--gold)]">
                          <CheckCircle className="w-6 h-6" />
                        </div>
                        <div>
                          <div className="text-2xl font-bold text-[var(--gold)]">{milestone.year}</div>
                          <div className="text-lg font-semibold text-[var(--foreground)]">{milestone.title}</div>
                        </div>
                      </div>
                      <p className="text-[var(--muted-foreground)]">{milestone.description}</p>
                    </div>
                  </div>
                  <div className="lg:w-1/2 hidden lg:block" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Beauty categories highlight - no staff photos */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <div className="text-center mb-10">
            <span className="text-sm font-semibold text-[var(--gold)] bg-[var(--gold)]/10 px-4 py-2 rounded-full">
              What We Offer
            </span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold mt-4 mb-3 text-[var(--foreground)]">Curated for You</h2>
            <p className="text-lg text-[var(--muted-foreground)] max-w-xl mx-auto">
              Skincare, makeup, haircare, fragrance and accessories
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: Droplets, label: "Skincare" },
              { icon: Sparkles, label: "Makeup" },
              { icon: Leaf, label: "Haircare" },
              { icon: Heart, label: "Fragrance & More" },
            ].map((item, index) => {
              const Icon = item.icon
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.08, duration: 0.4 }}
                  viewport={{ once: true }}
                  className="bg-white rounded-2xl p-6 text-center border border-[var(--nude)]/60 hover:border-[var(--gold)]/30 hover:shadow-md transition-all"
                >
                  <div className="w-14 h-14 bg-[var(--gold)]/10 rounded-2xl flex items-center justify-center mx-auto mb-3 text-[var(--gold)]">
                    <Icon className="w-7 h-7" />
                  </div>
                  <p className="font-semibold text-[var(--foreground)]">{item.label}</p>
                </motion.div>
              )
            })}
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="rounded-2xl bg-[var(--primary)] border border-[var(--gold)]/30 p-12 text-center text-white overflow-hidden"
        >
          <div className="relative z-10">
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">Join the GlowNest Family</h2>
            <p className="text-lg mb-8 text-white/90 max-w-xl mx-auto">
              Experience premium beauty and care. Start shopping today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link href="/collection">
                <Button className="w-full sm:w-auto min-h-[56px] bg-[var(--gold)] hover:bg-[#B8962E] text-white px-8 py-6 text-lg font-semibold shadow-lg border-0">
                  Shop Now
                </Button>
              </Link>
              <Link href="/contact" className="w-full sm:w-auto">
                <Button
                  variant="outline"
                  className="w-full sm:w-auto min-h-[56px] rounded-md border-2 border-white text-white bg-transparent hover:bg-white hover:text-[var(--primary)] px-8 py-6 text-lg font-semibold transition-colors"
                >
                  Contact Us
                </Button>
              </Link>
            </div>
          </div>
        </motion.div>
      </div>

      <Footer />
    </div>
  )
}
