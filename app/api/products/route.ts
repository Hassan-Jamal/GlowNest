import { createClient, SupabaseClient } from "@supabase/supabase-js"
import { type NextRequest, NextResponse } from "next/server"
import { generateSlug } from "@/lib/utils"

function getSupabase(): SupabaseClient | null {
  const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY
  if (!url || !key || key === "your-service-role-key-here") return null
  return createClient(url, key)
}

export async function GET(request: NextRequest) {
  try {
    const supabase = getSupabase()
    if (!supabase) {
      return NextResponse.json(
        { success: false, error: "Server configuration error. Add SUPABASE_SERVICE_ROLE_KEY to .env.local", data: [] },
        { status: 503 }
      )
    }

    const searchParams = request.nextUrl.searchParams
    const collection = searchParams.get("collection")
    const type = searchParams.get("type")
    const category = searchParams.get("category")

    let query = supabase
      .from("products")
      .select("*")
      .order("created_at", { ascending: false })

    if (collection) query = query.eq("collection", collection)
    if (type) query = query.eq("type", type)
    if (category) query = query.eq("category", category)

    const { data: products, error } = await query

    if (error) {
      console.error("Error fetching products:", error)
      const message = /invalid|api key|jwt/i.test(error.message) ? "Invalid Supabase key. Check SUPABASE_SERVICE_ROLE_KEY in .env.local" : error.message
      return NextResponse.json({ success: false, error: message, data: [] }, { status: 500 })
    }

    return NextResponse.json({ success: true, data: products || [], count: products?.length || 0 }, { status: 200 })
  } catch (error) {
    console.error("Error fetching products:", error)
    return NextResponse.json(
      { success: false, error: error instanceof Error ? error.message : "Failed to fetch products", data: [] },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const supabase = getSupabase()
    if (!supabase) {
      return NextResponse.json(
        { success: false, error: "Server configuration error. Add SUPABASE_SERVICE_ROLE_KEY to .env.local" },
        { status: 503 }
      )
    }

    const body = await request.json()

    if (!body.slug && body.name) {
      let baseSlug = generateSlug(body.name)
      let slug = baseSlug
      let counter = 1
      while (true) {
        const { data: existing } = await supabase.from("products").select("id").eq("slug", slug).single()
        if (!existing) break
        slug = `${baseSlug}-${counter}`
        counter++
      }
      body.slug = slug
    }

    const { data: product, error } = await supabase.from("products").insert([body]).select().single()

    if (error) {
      console.error("Error creating product:", error)
      const message = /invalid|api key|jwt/i.test(error.message)
        ? "Invalid Supabase key. Check SUPABASE_SERVICE_ROLE_KEY in .env.local"
        : /character varying\(500\)|value too long/i.test(error.message)
          ? "Image value is too long for your current database schema. Run database-migration-image-text.sql in Supabase SQL Editor and try again."
          : error.message
      return NextResponse.json({ success: false, error: message }, { status: 500 })
    }

    return NextResponse.json({ success: true, data: product }, { status: 201 })
  } catch (error) {
    console.error("Error creating product:", error)
    return NextResponse.json(
      { success: false, error: error instanceof Error ? error.message : "Failed to create product" },
      { status: 500 }
    )
  }
}
