# API Endpoints Documentation
## Complete List of APIs Triggered on Different Actions

This document provides a comprehensive list of all API endpoints in the application, what actions trigger them, and their request/response formats.

---

## 📋 Table of Contents

1. [Authentication APIs](#authentication-apis)
2. [Product APIs](#product-apis)
3. [Collection APIs](#collection-apis)
4. [Order APIs](#order-apis)
5. [Contact APIs](#contact-apis)
6. [Customer APIs](#customer-apis)
7. [System APIs](#system-apis)

---

## 🔐 Authentication APIs

### 1. Admin Login
**Endpoint:** `POST /api/auth/login`  
**Triggered When:**
- User submits login form on `/admin/login`
- Admin attempts to access protected admin routes

**Request Body:**
```json
{
  "email": "admin@easyshop.com",
  "password": "admin123"
}
```

**Response:**
```json
{
  "success": true,
  "token": "jwt_token_here",
  "admin": {
    "id": "uuid",
    "email": "admin@easyshop.com",
    "name": "Admin User",
    "role": "admin"
  }
}
```

**Used In:**
- `app/admin/login/page.tsx` - Login form submission
- Admin route protection middleware

**Status Codes:**
- `200` - Login successful
- `401` - Invalid credentials
- `500` - Server error

---

### 2. Admin Register
**Endpoint:** `POST /api/auth/register`  
**Triggered When:**
- Admin creates a new admin account
- Registration form is submitted

**Request Body:**
```json
{
  "email": "newadmin@example.com",
  "password": "password123",
  "name": "New Admin"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Admin registered successfully"
}
```

**Used In:**
- Admin registration flow (if implemented)

**Status Codes:**
- `201` - Registration successful
- `400` - Validation error
- `409` - Email already exists
- `500` - Server error

---

## 📦 Product APIs

### 3. Get All Products
**Endpoint:** `GET /api/products`  
**Triggered When:**
- Home page loads (`/`)
- Collection page loads (`/collection`)
- Admin products page loads (`/admin/products`)
- Products dashboard refreshes (auto-refresh every 30 seconds)
- User filters products by type or collection

**Query Parameters:**
- `type` (optional): Filter by product type (dress, jacket, tshirt, etc.)
- `collection` (optional): Filter by collection ID
- `featured` (optional): Get only featured products

**Example Request:**
```
GET /api/products?type=dress&collection=abc123
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "uuid",
      "name": "Elegant Evening Dress",
      "slug": "elegant-evening-dress",
      "description": "Beautiful evening dress...",
      "price": 5000,
      "image": "https://...",
      "category": "women",
      "type": "dress",
      "in_stock": true,
      "sizes": ["S", "M", "L"],
      "colors": ["Black", "Red"],
      "collection": "collection-id",
      "created_at": "2024-01-01T00:00:00Z"
    }
  ]
}
```

**Used In:**
- `app/page.tsx` - Home page product listing
- `app/collection/page.tsx` - Collection page
- `app/admin/products/page.tsx` - Admin products management
- `hooks/useProducts.ts` - Product fetching hook
- `hooks/useRealtimeData.ts` - Real-time data updates

**Status Codes:**
- `200` - Success
- `500` - Server error

---

### 4. Get Product by ID
**Endpoint:** `GET /api/products/[id]`  
**Triggered When:**
- Admin views product details from admin panel
- Legacy product links are accessed

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "name": "Product Name",
    "slug": "product-slug",
    "description": "...",
    "price": 5000,
    "image": "https://...",
    // ... other fields
  }
}
```

**Used In:**
- `hooks/useProducts.ts` - `getProduct()` function
- Admin product viewing (fallback from slug)

**Status Codes:**
- `200` - Success
- `404` - Product not found
- `500` - Server error

---

### 5. Get Product by Slug
**Endpoint:** `GET /api/products/slug/[slug]`  
**Triggered When:**
- User clicks on a product card
- Direct navigation to product page: `/product/elegant-evening-dress`
- Product page component loads (`app/product/[slug]/page.tsx`)
- SEO-friendly product URL is accessed

**Example Request:**
```
GET /api/products/slug/elegant-evening-dress
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "name": "Elegant Evening Dress",
    "slug": "elegant-evening-dress",
    "description": "...",
    "price": 5000,
    // ... other fields
  }
}
```

**Used In:**
- `app/product/[slug]/page.tsx` - Product detail page
- `hooks/useProducts.ts` - `getProductBySlug()` function
- `components/product-card.tsx` - Product card links

**Special Features:**
- Falls back to ID-based lookup if slug not found (backward compatibility)

**Status Codes:**
- `200` - Success
- `404` - Product not found
- `500` - Server error

---

### 6. Create Product
**Endpoint:** `POST /api/products`  
**Triggered When:**
- Admin submits "Add Product" form (`/admin/add-product`)
- Admin creates a new product in admin panel

**Request Body:**
```json
{
  "name": "New Product",
  "description": "Product description here",
  "price": 5000,
  "image": "https://image-url.com/image.jpg",
  "category": "women",
  "type": "dress",
  "collection": "collection-id",
  "in_stock": true,
  "sizes": ["S", "M", "L", "XL"],
  "colors": ["Black", "Red", "Blue"]
}
```

**Note:** Slug is auto-generated from product name if not provided

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "new-product-uuid",
    "slug": "new-product",
    // ... created product data
  }
}
```

**Used In:**
- `app/admin/add-product/page.tsx` - Add product form
- `hooks/useRealtimeData.ts` - `createProduct()` function

**Status Codes:**
- `201` - Product created
- `400` - Validation error
- `500` - Server error

---

### 7. Update Product
**Endpoint:** `PUT /api/products/[id]`  
**Triggered When:**
- Admin submits "Edit Product" form (`/admin/edit/[id]`)
- Admin updates product details

**Request Body:**
```json
{
  "name": "Updated Product Name",
  "price": 6000,
  "in_stock": false,
  // ... other fields to update
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    // ... updated product data
  }
}
```

**Used In:**
- `app/admin/edit/[id]/page.tsx` - Edit product form
- `hooks/useRealtimeData.ts` - `updateProduct()` function

**Status Codes:**
- `200` - Product updated
- `404` - Product not found
- `400` - Validation error
- `500` - Server error

---

### 8. Delete Product
**Endpoint:** `DELETE /api/products/[id]`  
**Triggered When:**
- Admin clicks delete button in products list
- Admin confirms product deletion in modal
- Admin removes product from inventory

**Response:**
```json
{
  "success": true,
  "message": "Product deleted successfully"
}
```

**Used In:**
- `app/admin/products/page.tsx` - Delete product action
- `app/admin/inventory/page.tsx` - Inventory management
- `hooks/useRealtimeData.ts` - `deleteProduct()` function

**Status Codes:**
- `200` - Product deleted
- `404` - Product not found
- `500` - Server error

---

## 🗂️ Collection APIs

### 9. Get All Collections
**Endpoint:** `GET /api/collections`  
**Triggered When:**
- Home page loads and displays collection sections
- Collections page loads
- User navigates to collections

**Query Parameters:**
- `type` (optional): Filter by collection type

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "uuid",
      "name": "Summer Collection",
      "description": "...",
      "image": "https://...",
      "type": "seasonal",
      "productCount": 15
    }
  ]
}
```

**Used In:**
- `app/page.tsx` - Home page collections
- `app/collection/page.tsx` - Collections listing
- `hooks/useProducts.ts` - Collection fetching

**Status Codes:**
- `200` - Success
- `500` - Server error

---

### 10. Get Collection by ID
**Endpoint:** `GET /api/collections/[id]`  
**Triggered When:**
- User views a specific collection
- Collection detail page loads

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "name": "Collection Name",
    "description": "...",
    "image": "https://...",
    "products": [
      // ... products in collection
    ]
  }
}
```

**Used In:**
- Collection detail pages

**Status Codes:**
- `200` - Success
- `404` - Collection not found
- `500` - Server error

---

### 11. Create Collection
**Endpoint:** `POST /api/collections`  
**Triggered When:**
- Admin creates a new product collection

**Request Body:**
```json
{
  "name": "New Collection",
  "description": "Collection description",
  "image": "https://...",
  "type": "seasonal"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    // ... created collection data
  }
}
```

**Status Codes:**
- `201` - Collection created
- `400` - Validation error
- `500` - Server error

---

### 12. Update Collection
**Endpoint:** `PUT /api/collections/[id]`  
**Triggered When:**
- Admin updates collection details

**Request Body:**
```json
{
  "name": "Updated Collection Name",
  "description": "..."
}
```

**Status Codes:**
- `200` - Collection updated
- `404` - Collection not found
- `500` - Server error

---

### 13. Delete Collection
**Endpoint:** `DELETE /api/collections/[id]`  
**Triggered When:**
- Admin deletes a collection

**Status Codes:**
- `200` - Collection deleted
- `404` - Collection not found
- `500` - Server error

---

## 🛒 Order APIs

### 14. Create Order
**Endpoint:** `POST /api/orders`  
**Triggered When:**
- User submits checkout form (`/checkout`)
- User places an order after adding items to cart
- Order confirmation button is clicked

**Request Body:**
```json
{
  "customer_name": "John Doe",
  "email": "john@example.com",
  "phone": "+923001234567",
  "address": "123 Main Street, Lahore, 54000",
  "city": "Lahore",
  "postal_code": "54000",
  "items": [
    {
      "productId": "product-uuid",
      "productName": "Product Name",
      "quantity": 2,
      "price": 5000
    }
  ],
  "total_amount": 10500,
  "status": "pending",
  "payment_method": "cash_on_delivery"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "order-uuid",
    "customer_name": "John Doe",
    "email": "john@example.com",
    "total": 10500,
    "status": "pending",
    "created_at": "2024-01-01T00:00:00Z"
  }
}
```

**Used In:**
- `app/checkout/page.tsx` - Checkout form submission
- `lib/api.ts` - `createOrder()` function

**Additional Actions:**
- Saves order to Supabase database
- Stores customer information
- Stores order items
- Appears in admin orders section

**Status Codes:**
- `201` - Order created
- `400` - Validation error
- `500` - Server error

---

### 15. Get All Orders
**Endpoint:** `GET /api/orders`  
**Triggered When:**
- Admin orders page loads (`/admin/orders`)
- Admin dashboard loads
- Real-time data refresh (every 30 seconds)
- Admin views order management section

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "order-uuid",
      "customer": {
        "name": "John Doe",
        "email": "john@example.com",
        "phone": "+923001234567",
        "address": "123 Main Street"
      },
      "items": [
        {
          "productId": "uuid",
          "quantity": 2,
          "price": 5000
        }
      ],
      "total": 10500,
      "status": "pending",
      "payment_method": "cash_on_delivery",
      "created_at": "2024-01-01T00:00:00Z"
    }
  ]
}
```

**Used In:**
- `app/admin/orders/page.tsx` - Orders management
- `hooks/useRealtimeData.ts` - Real-time order fetching
- Admin dashboard analytics

**Status Codes:**
- `200` - Success
- `401` - Unauthorized (if not admin)
- `500` - Server error

---

### 16. Get Order by ID
**Endpoint:** `GET /api/orders/[id]`  
**Triggered When:**
- User tracks order by order ID (`/track-order?orderId=xxx`)
- Admin views order details
- Order detail page loads

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "order-uuid",
    "customer_name": "John Doe",
    "email": "john@example.com",
    "phone": "+923001234567",
    "address": "123 Main Street",
    "items": [...],
    "total": 10500,
    "status": "pending",
    "created_at": "2024-01-01T00:00:00Z"
  }
}
```

**Used In:**
- `app/track-order/page.tsx` - Order tracking
- Admin order detail views

**Status Codes:**
- `200` - Success
- `404` - Order not found
- `500` - Server error

---

### 17. Update Order Status
**Endpoint:** `PUT /api/orders/[id]`  
**Triggered When:**
- Admin changes order status (pending → processing → shipped → delivered)
- Admin updates order information
- Order status dropdown changes in admin panel

**Request Body:**
```json
{
  "status": "shipped"
}
```

**Or:**
```json
{
  "status": "shipped",
  "notes": "Order shipped via courier"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    // ... updated order data
  }
}
```

**Used In:**
- `app/admin/orders/page.tsx` - Status updates
- `hooks/useRealtimeData.ts` - `updateOrderStatus()` function
- Order management actions

**Status Codes:**
- `200` - Order updated
- `404` - Order not found
- `400` - Invalid status
- `500` - Server error

---

### 18. Track Order
**Endpoint:** `GET /api/orders/track`  
**Triggered When:**
- User searches for order by order ID
- Order tracking form is submitted
- User clicks "Track Order" button

**Query Parameters:**
- `orderId` (required): Order ID to track

**Example Request:**
```
GET /api/orders/track?orderId=order-uuid
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "order-uuid",
    "status": "shipped",
    "tracking_info": {
      // ... tracking details
    }
  }
}
```

**Used In:**
- `app/track-order/page.tsx` - Order tracking page
- Order search functionality

**Status Codes:**
- `200` - Success
- `404` - Order not found
- `500` - Server error

---

## 📧 Contact APIs

### 19. Submit Contact Form
**Endpoint:** `POST /api/contact`  
**Triggered When:**
- User submits contact form (`/contact`)
- User sends a message through contact page
- Contact form validation passes

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "+923001234567",
  "message": "I have a question about..."
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "message-uuid",
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "+923001234567",
    "message": "...",
    "created_at": "2024-01-01T00:00:00Z"
  },
  "emailSent": true
}
```

**Used In:**
- `app/contact/page.tsx` - Contact form submission
- `lib/api.ts` - `submitContactForm()` function

**Additional Actions:**
- Saves message to Supabase database
- **Sends email notification to:** `hassanjamal6577987@gmail.com`
- Email includes formatted HTML with all contact details

**Status Codes:**
- `201` - Message submitted
- `400` - Validation error
- `500` - Server error

---

### 20. Get Contact Messages
**Endpoint:** `GET /api/contact`  
**Triggered When:**
- Admin views contact messages section
- Admin inbox page loads
- Admin checks for new messages

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "message-uuid",
      "name": "John Doe",
      "email": "john@example.com",
      "phone": "+923001234567",
      "message": "...",
      "created_at": "2024-01-01T00:00:00Z"
    }
  ],
  "count": 10
}
```

**Used In:**
- Admin contact messages management
- Customer support dashboard

**Status Codes:**
- `200` - Success
- `401` - Unauthorized (if not admin)
- `500` - Server error

---

## 👥 Customer APIs

### 21. Get All Customers
**Endpoint:** `GET /api/customers`  
**Triggered When:**
- Admin customers page loads (`/admin/customers`)
- Admin views customer list
- Customer analytics loads

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "customer-uuid",
      "name": "John Doe",
      "email": "john@example.com",
      "phone": "+923001234567",
      "total_orders": 5,
      "total_spent": 25000,
      "created_at": "2024-01-01T00:00:00Z"
    }
  ]
}
```

**Used In:**
- `app/admin/customers/page.tsx` - Customer management
- Admin analytics dashboard
- `hooks/useRealtimeData.ts` - Customer data fetching

**Status Codes:**
- `200` - Success
- `401` - Unauthorized
- `500` - Server error

---

### 22. Create Customer
**Endpoint:** `POST /api/customers`  
**Triggered When:**
- Admin creates a new customer manually
- Customer registration (if implemented)

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "+923001234567",
  "address": "123 Main Street"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    // ... customer data
  }
}
```

**Used In:**
- `app/admin/customers/new/page.tsx` - Create customer form
- Customer management

**Status Codes:**
- `201` - Customer created
- `400` - Validation error
- `409` - Email already exists
- `500` - Server error

---

## 🔧 System APIs

### 23. Health Check
**Endpoint:** `GET /api/health`  
**Triggered When:**
- System health monitoring
- API testing page loads (`/api-test`)
- Application startup checks
- Automated health checks

**Response:**
```json
{
  "success": true,
  "status": "healthy",
  "database": "connected",
  "timestamp": "2024-01-01T00:00:00Z"
}
```

**Used In:**
- `app/api-test/page.tsx` - API testing page
- System monitoring
- Deployment health checks

**Status Codes:**
- `200` - System healthy
- `503` - System unhealthy
- `500` - Server error

---

### 24. Test Connection
**Endpoint:** `GET /api/test`  
**Triggered When:**
- API testing page loads
- Developer tests API connectivity
- Connection verification needed

**Response:**
```json
{
  "success": true,
  "message": "API is working",
  "timestamp": "2024-01-01T00:00:00Z"
}
```

**Used In:**
- `app/api-test/page.tsx` - API testing
- Development debugging

**Status Codes:**
- `200` - Success
- `500` - Server error

---

## 📊 API Usage Summary by Page

### Client-Side Pages:

| Page | APIs Called | Trigger |
|------|------------|---------|
| `/` (Home) | `GET /api/products`, `GET /api/collections` | Page load |
| `/collection` | `GET /api/products?type=...` | Page load, filter change |
| `/product/[slug]` | `GET /api/products/slug/[slug]` | Page load, product click |
| `/cart` | None (localStorage only) | Cart operations |
| `/checkout` | `POST /api/orders` | Form submission |
| `/track-order` | `GET /api/orders/[id]`, `GET /api/orders/track` | Search, page load |
| `/contact` | `POST /api/contact` | Form submission |
| `/about` | None | Static content |

### Admin Pages:

| Page | APIs Called | Trigger |
|------|------------|---------|
| `/admin/login` | `POST /api/auth/login` | Login form submission |
| `/admin/products` | `GET /api/products`, `DELETE /api/products/[id]` | Page load, delete action, auto-refresh (30s) |
| `/admin/add-product` | `POST /api/products` | Form submission |
| `/admin/edit/[id]` | `GET /api/products/[id]`, `PUT /api/products/[id]` | Page load, form submission |
| `/admin/orders` | `GET /api/orders`, `PUT /api/orders/[id]` | Page load, status update, auto-refresh (30s) |
| `/admin/customers` | `GET /api/customers`, `POST /api/customers` | Page load, create customer |
| `/admin/dashboard` | `GET /api/products`, `GET /api/orders`, `GET /api/customers` | Page load, auto-refresh (30s) |
| `/admin/inventory` | `GET /api/products` | Page load, auto-refresh (30s) |
| `/admin/analytics` | `GET /api/products`, `GET /api/orders` | Page load, data refresh |

---

## 🔄 Real-Time Data Updates

Several admin pages use the `useRealtimeData` hook which:
- Fetches data on page load
- Auto-refreshes every **30 seconds**
- Updates when admin actions occur (create, update, delete)

**Pages with Auto-Refresh:**
- `/admin/products`
- `/admin/orders`
- `/admin/dashboard`
- `/admin/inventory`
- `/admin/analytics`

---

## 🔒 Authentication

**Protected Endpoints** (require admin token):
- `POST /api/products` (Create)
- `PUT /api/products/[id]` (Update)
- `DELETE /api/products/[id]` (Delete)
- `GET /api/orders` (Admin view)
- `PUT /api/orders/[id]` (Update status)
- `GET /api/contact` (Admin view)
- `GET /api/customers` (Admin view)
- `POST /api/customers` (Create)

**Public Endpoints:**
- `GET /api/products` (List)
- `GET /api/products/[id]` (View)
- `GET /api/products/slug/[slug]` (View by slug)
- `GET /api/collections` (List)
- `POST /api/orders` (Create order)
- `GET /api/orders/[id]` (Track order)
- `POST /api/contact` (Submit message)

**Authentication Header:**
```
Authorization: Bearer <adminToken>
```

Token is stored in `localStorage` as `adminToken` and automatically included in requests via axios interceptor.

---

## 📝 Notes

1. **Slug Auto-Generation**: When creating products, slugs are automatically generated from product names if not provided.

2. **Email Notifications**: Contact form submissions trigger email notifications to `hassanjamal6577987@gmail.com`.

3. **Backward Compatibility**: Product slug API falls back to ID-based lookup if slug is not found.

4. **Error Handling**: All API calls include error handling and return standardized error responses.

5. **Response Format**: All APIs return responses in format:
   ```json
   {
     "success": true/false,
     "data": {...},
     "error": "error message" (if failed)
   }
   ```

---

## 🚀 Quick Reference

| Action | Method | Endpoint | Auth Required |
|--------|--------|----------|---------------|
| View products | GET | `/api/products` | No |
| View product by slug | GET | `/api/products/slug/[slug]` | No |
| Add product | POST | `/api/products` | Yes |
| Update product | PUT | `/api/products/[id]` | Yes |
| Delete product | DELETE | `/api/products/[id]` | Yes |
| Place order | POST | `/api/orders` | No |
| Track order | GET | `/api/orders/track?orderId=xxx` | No |
| View orders (admin) | GET | `/api/orders` | Yes |
| Update order status | PUT | `/api/orders/[id]` | Yes |
| Submit contact | POST | `/api/contact` | No |
| Admin login | POST | `/api/auth/login` | No |
| View customers | GET | `/api/customers` | Yes |

---

**Last Updated:** Today  
**Total Endpoints:** 24  
**Authentication Method:** JWT Bearer Token

