import { createClient, SupabaseClient } from "@supabase/supabase-js"
import { type NextRequest, NextResponse } from "next/server"

function getSupabase(): SupabaseClient | null {
  const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY
  if (!url || !key) return null
  return createClient(url, key)
}

export async function GET(request: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
  const supabase = getSupabase()
  if (!supabase) {
    return NextResponse.json({ success: false, error: "Server configuration error" }, { status: 503 })
  }
  try {
    const { slug } = await params
    
    // First try to find by slug
    let { data: product, error } = await supabase
      .from('products')
      .select('*')
      .eq('slug', slug)
      .single()

    // If not found by slug, try by ID (for backward compatibility)
    if (error || !product) {
      const { data: productById, error: errorById } = await supabase
        .from('products')
        .select('*')
        .eq('id', slug)
        .single()
      
      if (productById && !errorById) {
        product = productById
        error = null
      }
    }

    if (error || !product) {
      return NextResponse.json(
        {
          success: false,
          error: "Product not found",
        },
        { status: 404 },
      )
    }

    return NextResponse.json(
      {
        success: true,
        data: product,
      },
      { status: 200 },
    )
  } catch (error) {
    console.error("[v0] Error fetching product by slug:", error)
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : "Failed to fetch product",
      },
      { status: 500 },
    )
  }
}

