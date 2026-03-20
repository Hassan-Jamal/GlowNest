const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "/api"

async function safeJson<T = unknown>(res: Response): Promise<T> {
  const contentType = res.headers.get("content-type") || ""
  if (!contentType.includes("application/json")) {
    const text = await res.text()
    throw new Error(text.slice(0, 100) || "Invalid response")
  }
  return res.json() as Promise<T>
}

export interface Product {
  id: string
  name: string
  description: string
  price: number
  image: string
  category: string
  collection: string
  type: "stitched" | "unstitched"
  in_stock: boolean
  created_at: string
}

export interface Collection {
  id: string
  name: string
  description: string
  image: string
  type: string
  productCount: number
}

export interface Order {
  id: string
  customer_name: string
  email: string
  phone: string
  address: string
  city?: string
  postal_code?: string
  items: Array<{ productId: string; quantity: number; price: number }>
  total_amount: number
  status: "pending" | "processing" | "shipped" | "delivered" | "cancelled"
  created_at: string
  updated_at: string
}

export interface ContactMessage {
  id: string
  name: string
  email: string
  phone: string
  message: string
  created_at: string
}

// Products API
export async function getProducts(filters?: { collection?: string; type?: string }) {
  try {
    const params = new URLSearchParams()
    if (filters?.collection) params.append("collection", filters.collection)
    if (filters?.type) params.append("type", filters.type)

    const response = await fetch(`${API_BASE_URL}/products?${params}`)
    const result = await safeJson<any>(response).catch(() => ({ data: null }))
    if (!response.ok) throw new Error((result as any)?.error || "Failed to fetch products")
    return result?.data ?? result
  } catch (error) {
    console.error("Error fetching products:", error)
    throw error
  }
}

export async function getProductById(id: string) {
  try {
    const response = await fetch(`${API_BASE_URL}/products/${id}`)
    const result = await safeJson<any>(response).catch(() => ({}))
    if (!response.ok) throw new Error((result as any)?.error || "Failed to fetch product")
    return result?.data ?? result
  } catch (error) {
    console.error("Error fetching product:", error)
    throw error
  }
}

export async function createProduct(data: Partial<Product>, token?: string) {
  try {
    const response = await fetch(`${API_BASE_URL}/products`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(token && { Authorization: `Bearer ${token}` }),
      },
      body: JSON.stringify(data),
    })
    const result = await safeJson<any>(response).catch(() => ({ success: false }))
    if (!response.ok) throw new Error((result as any)?.error || "Failed to create product")
    return result?.data ?? result
  } catch (error) {
    console.error("Error creating product:", error)
    throw error
  }
}

export async function updateProduct(id: string, data: Partial<Product>, token?: string) {
  try {
    const response = await fetch(`${API_BASE_URL}/products/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        ...(token && { Authorization: `Bearer ${token}` }),
      },
      body: JSON.stringify(data),
    })
    const result = await safeJson<any>(response).catch(() => ({}))
    if (!response.ok) throw new Error((result as any)?.error || "Failed to update product")
    return result?.data ?? result
  } catch (error) {
    console.error("Error updating product:", error)
    throw error
  }
}

export async function deleteProduct(id: string, token?: string) {
  try {
    const response = await fetch(`${API_BASE_URL}/products/${id}`, {
      method: "DELETE",
      headers: {
        ...(token && { Authorization: `Bearer ${token}` }),
      },
    })
    const result = await safeJson<any>(response).catch(() => ({}))
    if (!response.ok) throw new Error((result as any)?.error || "Failed to delete product")
    return result
  } catch (error) {
    console.error("Error deleting product:", error)
    throw error
  }
}

// Collections API
export async function getCollections() {
  try {
    const response = await fetch(`${API_BASE_URL}/collections`)
    const result = await safeJson<any>(response).catch(() => ({ data: null }))
    if (!response.ok) throw new Error((result as any)?.error || "Failed to fetch collections")
    return result?.data ?? result
  } catch (error) {
    console.error("Error fetching collections:", error)
    throw error
  }
}

export async function getCollectionById(id: string) {
  try {
    const response = await fetch(`${API_BASE_URL}/collections/${id}`)
    const result = await safeJson<any>(response).catch(() => ({}))
    if (!response.ok) throw new Error((result as any)?.error || "Failed to fetch collection")
    return result?.data ?? result
  } catch (error) {
    console.error("Error fetching collection:", error)
    throw error
  }
}

// Orders API
export async function createOrder(data: Partial<Order>) {
  try {
    const response = await fetch(`${API_BASE_URL}/orders`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    })
    const result = await safeJson<any>(response).catch(() => ({ success: false, data: null }))
    if (!response.ok) throw new Error((result as any)?.error || "Failed to create order")
    return result?.data ?? result
  } catch (error) {
    console.error("Error creating order:", error)
    throw error
  }
}

export async function getOrders(token?: string) {
  try {
    const response = await fetch(`${API_BASE_URL}/orders`, {
      headers: {
        ...(token && { Authorization: `Bearer ${token}` }),
      },
    })
    const result = await safeJson<any>(response).catch(() => ({ data: null }))
    if (!response.ok) throw new Error((result as any)?.error || "Failed to fetch orders")
    return result?.data ?? result
  } catch (error) {
    console.error("Error fetching orders:", error)
    throw error
  }
}

export async function updateOrderStatus(id: string, status: string, token?: string) {
  try {
    const response = await fetch(`${API_BASE_URL}/orders/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        ...(token && { Authorization: `Bearer ${token}` }),
      },
      body: JSON.stringify({ status }),
    })
    const result = await safeJson<any>(response).catch(() => ({}))
    if (!response.ok) throw new Error((result as any)?.error || "Failed to update order")
    return result?.data ?? result
  } catch (error) {
    console.error("Error updating order:", error)
    throw error
  }
}

// Contact API – Formspree (emails to your Formspree form’s address)
const FORMSPREE_FORM_ID = process.env.NEXT_PUBLIC_FORMSPREE_FORM_ID

export async function submitContactForm(data: Partial<ContactMessage>) {
  if (!FORMSPREE_FORM_ID) {
    console.error("NEXT_PUBLIC_FORMSPREE_FORM_ID is not set. Add it in .env.local after creating a form at formspree.io.")
    throw new Error("Contact form is not configured. Please set NEXT_PUBLIC_FORMSPREE_FORM_ID.")
  }
  try {
    const response = await fetch(`https://formspree.io/f/${FORMSPREE_FORM_ID}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name: data.name,
        email: data.email,
        phone: data.phone,
        message: data.message,
        _replyto: data.email,
      }),
    })
    const result = await safeJson<any>(response).catch(() => ({}))
    if (!response.ok) throw new Error((result as any)?.error || "Failed to submit contact form")
    return result?.data ?? result ?? { ok: true }
  } catch (error) {
    console.error("Error submitting contact form:", error)
    throw error
  }
}

export async function getContactMessages(token?: string) {
  try {
    const response = await fetch(`${API_BASE_URL}/contact`, {
      headers: {
        ...(token && { Authorization: `Bearer ${token}` }),
      },
    })
    const result = await safeJson<any>(response).catch(() => ({ data: null }))
    if (!response.ok) throw new Error((result as any)?.error || "Failed to fetch messages")
    return result?.data ?? result
  } catch (error) {
    console.error("Error fetching messages:", error)
    throw error
  }
}
