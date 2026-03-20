"use client"

import Link from "next/link"
import { ShoppingBag, Menu, X } from "lucide-react"
import { useState } from "react"
import { useCart } from "@/context/cart-context"
import { motion } from "framer-motion"
import Image from "next/image"

export function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const { itemCount } = useCart()

  const navItems = [
    { label: "Home", href: "/" },
    { label: "Skincare", href: "/collection?category=skincare" },
    { label: "Makeup", href: "/collection?category=makeup" },
    { label: "Haircare", href: "/collection?category=haircare" },
    { label: "Fragrance", href: "/collection?category=fragrance" },
    { label: "Accessories", href: "/collection?category=accessories" },
    { label: "Track Order", href: "/track-order" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ]

  return (
    <header className="sticky top-0 z-50 bg-gradient-primary backdrop-blur-lg border-b-2 border-[var(--gold-light)] shadow-lg shadow-[var(--gold)]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2 group shrink-0">
          <Image
            src="/glownest-logo.jpeg"
            alt="GlowNest – Beauty feels like home"
            width={220}
            height={72}
            className="h-14 sm:h-16 w-auto object-contain group-hover:opacity-90 transition-opacity duration-300 drop-shadow-sm"
            priority
          />
        </Link>

        <div className="hidden md:flex flex-1 max-w-sm lg:max-w-md mx-6">
          <div className="relative w-full group/search">
            <input
              type="text"
              placeholder="Search beauty products..."
              className="w-full px-4 py-3 pl-11 pr-4 text-sm border-2 border-[var(--gold-light)] rounded-full focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-white/80 bg-white/90 focus:bg-white text-[var(--primary)] placeholder:text-[var(--muted-foreground)] transition-all duration-300"
            />
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-[var(--muted-foreground)] group-focus-within/search:text-[var(--primary)] transition-colors">
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>
        </div>

        <nav className="hidden md:flex items-center gap-1 lg:gap-2">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="px-3 py-2 rounded-lg text-sm font-medium text-[var(--primary)] hover:text-white hover:bg-white/20 transition-all duration-200 relative group"
            >
              {item.label}
              <span className="absolute bottom-1 left-0 w-0 h-0.5 bg-white group-hover:w-full transition-all duration-300 rounded-full" />
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <Link href="/cart" className="relative group">
            <div className="p-2.5 rounded-xl bg-white/20 hover:bg-white/30 border-2 border-[var(--gold-light)]/50 hover:border-white/60 transition-all duration-300">
              <ShoppingBag className="w-5 h-5 sm:w-6 sm:h-6 text-[var(--primary)] group-hover:text-white transition-colors" />
            </div>
            {itemCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 bg-[var(--primary)] text-[var(--gold)] text-xs min-w-[20px] h-5 px-1 rounded-full flex items-center justify-center font-semibold shadow-md ring-2 ring-[var(--gold-light)]">
                {itemCount}
              </span>
            )}
          </Link>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2.5 rounded-xl bg-white/20 hover:bg-white/30 border-2 border-[var(--gold-light)]/50 transition-colors"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-6 h-6 text-[var(--primary)]" /> : <Menu className="w-6 h-6 text-[var(--primary)]" />}
          </button>
        </div>
      </div>

      {isOpen && (
        <motion.nav
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.2 }}
          className="md:hidden bg-[var(--gold)]/95 border-t-2 border-[var(--gold-light)] overflow-hidden"
        >
          <div className="max-w-7xl mx-auto px-4 py-4 space-y-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="block px-4 py-3 rounded-xl text-sm font-medium text-[var(--primary)] hover:text-white hover:bg-white/20 transition-colors"
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </motion.nav>
      )}
    </header>
  )
}
