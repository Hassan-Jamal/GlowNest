import { createClient, SupabaseClient } from "@supabase/supabase-js"
import { NextResponse } from "next/server"

function getSupabase(): SupabaseClient | null {
  const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY
  if (!url || !key) return null
  return createClient(url, key)
}

export async function GET() {
  const supabase = getSupabase()
  if (!supabase) {
    return NextResponse.json(
      { status: "error", message: "Supabase not configured. Add env vars in Vercel." },
      { status: 503 },
    )
  }
  try {
    // Test Supabase connection by querying a simple table
    const { error } = await supabase
      .from('products')
      .select('id')
      .limit(1)

    if (error) {
      throw error
    }

    return NextResponse.json(
      {
        status: "ok",
        message: "Backend is running and Supabase is connected",
        timestamp: new Date().toISOString(),
      },
      { status: 200 },
    )
  } catch (error) {
    console.error("[v0] Health check error:", error)
    return NextResponse.json(
      {
        status: "error",
        message: "Failed to connect to Supabase",
        error: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    )
  }
}
