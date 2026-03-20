"use client"

import Link from "next/link"
import { Heart } from "lucide-react"
import { motion } from "framer-motion"
import { useState } from "react"
import { generateSlug } from "@/lib/utils"

const BEAUTY_TYPE_LABELS: Record<string, string> = {
  dress: "Skincare",
  jacket: "Makeup",
  tshirt: "Haircare",
  handbag: "Fragrance",
  suit: "Accessories",
  shoes: "Body Care",
  accessories: "Accessories",
}

interface ProductCardProps {
  id: string
  slug?: string
  name: string
  price: number
  image: string
  type: "dress" | "jacket" | "tshirt" | "handbag" | "suit" | "shoes" | "accessories"
}

export function ProductCard({ id, slug, name, price, image, type }: ProductCardProps) {
  const [isWishlisted, setIsWishlisted] = useState(false)
  const productSlug = slug || generateSlug(name) || id
  const typeLabel = BEAUTY_TYPE_LABELS[type] || "Beauty"

  return (
    <div className="group relative">
      <Link href={`/product/${productSlug}`}>
        <div className="relative overflow-hidden bg-gradient-to-br from-[var(--muted)] to-[var(--nude)]/30 aspect-square rounded-t-2xl">
          <img
            src={image || "/placeholder.svg"}
            alt={name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-[var(--foreground)] shadow-custom-sm border border-[var(--nude)]">
            {typeLabel}
          </div>
          <div className="absolute top-3 left-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <button
              onClick={(e) => {
                e.preventDefault()
                setIsWishlisted(!isWishlisted)
              }}
              className="w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-custom-sm hover:bg-white transition-colors"
              aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
            >
              <Heart className={`w-5 h-5 ${isWishlisted ? "fill-red-500 text-red-500" : "text-gray-600"}`} />
            </button>
          </div>
        </div>
      </Link>

      <div className="p-6 bg-white rounded-b-2xl border border-t-0 border-[var(--nude)]/50">
        <Link href={`/product/${productSlug}`}>
          <h3 className="font-serif font-bold text-xl hover:text-[var(--gold)] transition-colors line-clamp-2 mb-2">
            {name}
          </h3>
        </Link>
        <p className="text-2xl font-bold text-[var(--foreground)] mb-4">Rs. {price.toLocaleString()}</p>

        <div className="flex gap-3">
          <Link href={`/product/${productSlug}`} className="flex-1">
            <button className="w-full bg-[var(--gold)] hover:bg-[var(--gold)]/90 text-white py-3 rounded-xl font-semibold transition-all duration-300 shadow-custom-md hover:shadow-custom-lg hover-lift">
              View Details
            </button>
          </Link>
        </div>
      </div>
    </div>
  )
}
