import { NextRequest, NextResponse } from "next/server"
import { createClient, SupabaseClient } from "@supabase/supabase-js"

function getSupabase(): SupabaseClient | null {
  const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY
  if (!url || !key || key === "your-service-role-key-here") return null
  return createClient(url, key)
}

export async function GET() {
  try {
    const supabase = getSupabase()
    if (!supabase) {
      return NextResponse.json(
        { success: false, error: "Server configuration error. Add SUPABASE_SERVICE_ROLE_KEY to .env.local" },
        { status: 503 }
      )
    }
    const { data: orders, error } = await supabase
      .from("orders")
      .select("*")
      .order("created_at", { ascending: false })

    if (error) {
      console.error("Error fetching orders:", error)
      const message = /invalid|api key|jwt/i.test(error.message) ? "Invalid Supabase key. Check SUPABASE_SERVICE_ROLE_KEY in .env.local" : error.message
      return NextResponse.json({ success: false, error: message }, { status: 500 })
    }
    return NextResponse.json({ success: true, data: orders || [] })
  } catch (error) {
    console.error("Error in orders GET:", error)
    return NextResponse.json({ success: false, error: "Internal server error" }, { status: 500 })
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

    const orderData = await request.json()

    let customerData
    if (orderData.customer) {
      customerData = orderData.customer
    } else {
      customerData = {
        name: orderData.customer_name || orderData.name,
        email: orderData.email,
        phone: orderData.phone,
        address: orderData.address,
        city: orderData.city || null,
        postal_code: orderData.postal_code || null,
      }
    }

    let itemsData
    if (orderData.items && Array.isArray(orderData.items)) {
      itemsData = orderData.items.map((item: any) => ({
        product_id: item.productId || item.product_id,
        product_name: item.productName || item.name || item.product_name || "Unknown Product",
        quantity: item.quantity,
        price: item.price,
      }))
    } else {
      itemsData = []
    }

    const totalAmount = orderData.total_amount || orderData.total || 0

    const { data: order, error } = await supabase
      .from("orders")
      .insert([{
        customer: customerData,
        items: itemsData,
        total: totalAmount,
        status: orderData.status || "pending",
        payment_method: orderData.payment_method || orderData.paymentMethod || "cash_on_delivery",
        notes: orderData.notes || null,
        order_date: new Date().toISOString(),
        created_at: new Date().toISOString()
      }])
      .select()
      .single()

    if (error) {
      console.error("Error creating order:", error)
      const message = /invalid|api key|jwt/i.test(error.message) ? "Invalid Supabase key. Check SUPABASE_SERVICE_ROLE_KEY in .env.local" : error.message
      return NextResponse.json({ success: false, error: message }, { status: 500 })
    }
    return NextResponse.json({ success: true, data: order })
  } catch (error) {
    console.error("Error in orders POST:", error)
    return NextResponse.json({ success: false, error: "Internal server error" }, { status: 500 })
  }
}