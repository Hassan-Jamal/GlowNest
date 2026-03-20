import { createClient, SupabaseClient } from "@supabase/supabase-js"
import { type NextRequest, NextResponse } from "next/server"

function getSupabase(): SupabaseClient | null {
  const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY
  if (!url || !key) return null
  return createClient(url, key)
}

export async function GET(request: NextRequest) {
  const supabase = getSupabase()
  if (!supabase) {
    return NextResponse.json({ success: false, error: "Server configuration error" }, { status: 503 })
  }
  try {
    const { searchParams } = new URL(request.url)
    const orderId = searchParams.get("orderId")
    const email = searchParams.get("email")

    if (!orderId && !email) {
      return NextResponse.json(
        {
          success: false,
          error: "Order ID or Email is required",
        },
        { status: 400 },
      )
    }

    let query = supabase
      .from('orders')
      .select('*')
      .order('created_at', { ascending: false })

    if (orderId) {
      query = query.eq('id', orderId).limit(1)
    } else if (email) {
      // Query JSONB field for email - customer->>'email'
      query = query.filter('customer->>email', 'eq', email).limit(1)
    }

    const { data: orders, error } = await query

    if (error) {
      throw error
    }

    if (!orders || orders.length === 0) {
      return NextResponse.json(
        {
          success: false,
          error: "Order not found. Please check your Order ID or Email and try again.",
        },
        { status: 404 },
      )
    }

    const order = orders[0]
    
    // Transform order to match expected format
    const transformedOrder = {
      id: order.id,
      customer_name: order.customer?.name || order.customer_name || 'N/A',
      email: order.customer?.email || order.email || 'N/A',
      phone: order.customer?.phone || order.phone || 'N/A',
      address: order.customer?.address || order.address || 'N/A',
      city: order.customer?.city || order.city || null,
      postal_code: order.customer?.postal_code || order.postal_code || null,
      items: order.items || [],
      total_amount: order.total || order.total_amount || 0,
      status: order.status || 'pending',
      created_at: order.created_at || order.order_date,
      updated_at: order.updated_at || order.created_at,
    }

    return NextResponse.json(
      {
        success: true,
        data: transformedOrder,
      },
      { status: 200 },
    )
  } catch (error) {
    console.error("[v0] Error tracking order:", error)
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : "Failed to track order",
      },
      { status: 500 },
    )
  }
}
