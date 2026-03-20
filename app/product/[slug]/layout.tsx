import { Metadata } from "next"
import { createClient, SupabaseClient } from "@supabase/supabase-js"

function getSupabase(): SupabaseClient | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  if (!url || !key) return null
  return createClient(url, key)
}

type Props = {
  params: Promise<{ slug: string }>
  children: React.ReactNode
}

async function getProduct(slug: string) {
  const supabase = getSupabase()
  if (!supabase) return null
  try {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .eq('slug', slug)
      .single()

    if (error) return null
    return data
  } catch {
    return null
  }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const product = await getProduct(slug)

  if (!product) {
    return {
      title: "Product Not Found | GlowNest",
      description: "The product you're looking for doesn't exist or has been removed.",
    }
  }

  const metaTitle = product.meta_title || `${product.name} | GlowNest – Beauty feels like home`
  const metaDescription = product.meta_description ||
    `Shop ${product.name} from ${product.collection || "GlowNest"}. ${product.description?.slice(0, 100)}... Available in ${product.colors?.join(", ") || "multiple options"}.`
  const metaKeywords = product.meta_keywords ||
    `${product.name}, ${product.collection}, beauty, skincare, GlowNest`
  const ogTitle = product.og_title || metaTitle
  const ogDescription = product.og_description || metaDescription

  return {
    title: metaTitle,
    description: metaDescription,
    keywords: metaKeywords,
    authors: [{ name: "GlowNest" }],
    creator: "GlowNest",
    publisher: "GlowNest",
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    openGraph: {
      title: ogTitle,
      description: ogDescription,
      url: `https://glownest.com/product/${slug}`,
      siteName: "GlowNest",
      images: [
        { url: product.image || "/placeholder.jpg", width: 800, height: 800, alt: product.name },
      ],
      locale: "en_PK",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description: ogDescription,
      images: [product.image || "/placeholder.jpg"],
      creator: "@glownest",
    },
    alternates: { canonical: `https://glownest.com/product/${slug}` },
    other: {
      "product:price:amount": product.price?.toString() || "",
      "product:price:currency": "PKR",
      "product:availability": product.in_stock ? "in stock" : "out of stock",
      "product:category": product.collection || product.category || "",
      "product:brand": "GlowNest",
    },
  }
}

export default function ProductLayout({ children }: Props) {
  return <>{children}</>
}

