# EasyShop - Supabase Migration Guide

## Overview
This project has been migrated from MongoDB to Supabase for better scalability, real-time features, and easier management.

## Prerequisites
- Node.js 18+ installed
- Supabase account (free tier available)
- npm or yarn package manager

## Supabase Setup

### 1. Create Supabase Project
1. Go to [supabase.com](https://supabase.com)
2. Sign up/Login to your account
3. Click "New Project"
4. Choose your organization
5. Enter project details:
   - Name: `easyshop`
   - Database Password: (generate a strong password)
   - Region: Choose closest to your location
6. Click "Create new project"

### 2. Get Project Credentials
1. Go to Project Settings → API
2. Copy the following:
   - Project URL
   - Anon (public) key

### 3. Update Environment Variables
Update your `.env.local` file with Supabase credentials:

```env
# Remove MongoDB variables
# MONGODB_URI=...

# Add Supabase variables
NEXT_PUBLIC_SUPABASE_URL=your-supabase-project-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
JWT_SECRET=your-secret-key-change-in-production-easyshop-2024
NEXT_PUBLIC_API_URL=/api
```

### 4. Set Up Database Schema
1. Go to your Supabase project dashboard
2. Navigate to SQL Editor
3. Copy and paste the contents of `supabase-schema.sql` (included in this project)
4. Click "Run" to execute the SQL

This will create:
- `products` table with all product data
- `collections` table for product collections
- `orders` table for order management
- `contacts` table for contact messages
- `admins` table for admin authentication
- All necessary indexes and triggers

### 5. Verify Database Setup
After running the SQL schema, you should see:
- 5 tables created
- Sample data inserted
- Indexes created for performance
- Triggers for automatic timestamp updates

## Running the Application

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```

The application will start on `http://localhost:3000`

## Database Schema

### Products Table
```sql
- id (UUID, Primary Key)
- name (VARCHAR)
- description (TEXT)
- price (DECIMAL)
- image (VARCHAR)
- category (ENUM: women, men, kids)
- collection (VARCHAR)
- type (ENUM: stitched, unstitched)
- in_stock (BOOLEAN)
- sizes (TEXT[])
- colors (TEXT[])
- created_at (TIMESTAMP)
- updated_at (TIMESTAMP)
```

### Collections Table
```sql
- id (UUID, Primary Key)
- name (VARCHAR)
- description (TEXT)
- image (VARCHAR)
- type (ENUM: stitched, unstitched, seasonal)
- product_count (INTEGER)
- created_at (TIMESTAMP)
- updated_at (TIMESTAMP)
```

### Orders Table
```sql
- id (UUID, Primary Key)
- customer_name (VARCHAR)
- email (VARCHAR)
- phone (VARCHAR)
- address (TEXT)
- city (VARCHAR)
- postal_code (VARCHAR)
- items (JSONB) -- Array of order items
- total_amount (DECIMAL)
- status (ENUM: pending, processing, shipped, delivered, cancelled)
- created_at (TIMESTAMP)
- updated_at (TIMESTAMP)
```

### Contacts Table
```sql
- id (UUID, Primary Key)
- name (VARCHAR)
- email (VARCHAR)
- phone (VARCHAR)
- message (TEXT)
- status (ENUM: new, read, replied)
- created_at (TIMESTAMP)
- updated_at (TIMESTAMP)
```

### Admins Table
```sql
- id (UUID, Primary Key)
- email (VARCHAR, UNIQUE)
- password (VARCHAR) -- Hashed with bcrypt
- name (VARCHAR)
- role (ENUM: admin, superadmin)
- created_at (TIMESTAMP)
- updated_at (TIMESTAMP)
```

## API Endpoints

All API endpoints remain the same as before:

### Products
- `GET /api/products` - Get all products (with optional filters)
- `GET /api/products/[id]` - Get product by ID
- `POST /api/products` - Create product
- `PUT /api/products/[id]` - Update product
- `DELETE /api/products/[id]` - Delete product

### Collections
- `GET /api/collections` - Get all collections
- `GET /api/collections/[id]` - Get collection by ID
- `POST /api/collections` - Create collection
- `PUT /api/collections/[id]` - Update collection
- `DELETE /api/collections/[id]` - Delete collection

### Orders
- `GET /api/orders` - Get all orders
- `POST /api/orders` - Create order
- `GET /api/orders/[id]` - Get order by ID
- `PUT /api/orders/[id]` - Update order status
- `DELETE /api/orders/[id]` - Delete order

### Contact
- `GET /api/contact` - Get all contact messages
- `POST /api/contact` - Submit contact form

### Authentication
- `POST /api/auth/login` - Admin login
- `POST /api/auth/register` - Admin registration

### Health Check
- `GET /api/health` - Check backend and Supabase connection
- `GET /api/test` - Test endpoint

## Key Changes from MongoDB

### Field Name Changes
- `_id` → `id` (UUID instead of ObjectId)
- `inStock` → `in_stock`
- `createdAt` → `created_at`
- `updatedAt` → `updated_at`
- `productCount` → `product_count`
- `customerName` → `customer_name`
- `postalCode` → `postal_code`
- `totalAmount` → `total_amount`

### Data Types
- All IDs are now UUIDs instead of MongoDB ObjectIds
- Arrays are stored as PostgreSQL arrays
- JSON data (like order items) is stored as JSONB
- Timestamps are stored as TIMESTAMP WITH TIME ZONE

### Query Changes
- MongoDB queries replaced with Supabase client calls
- No more Mongoose models - using Supabase types
- Real-time subscriptions available (if needed)

## Testing the Migration

### 1. Health Check
Visit `http://localhost:3000/api/health` to verify Supabase connection

### 2. Test API Endpoints
Visit `http://localhost:3000/api-test` to run automated tests

### 3. Test Frontend
- Browse products on homepage
- View product details
- Test cart functionality
- Submit contact form
- Test admin login

## Troubleshooting

### Common Issues

1. **Supabase Connection Error**
   - Verify `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` in `.env.local`
   - Check if Supabase project is active
   - Verify network connectivity

2. **Database Schema Errors**
   - Ensure all SQL from `supabase-schema.sql` was executed
   - Check for any constraint violations
   - Verify table permissions

3. **API Route Errors**
   - Check browser console for errors
   - Verify Supabase client initialization
   - Check API route logs

4. **Field Name Mismatches**
   - Ensure all components use new field names (`id` instead of `_id`, etc.)
   - Check dummy data matches new schema
   - Verify API responses use correct field names

## Benefits of Supabase Migration

1. **Better Performance**: PostgreSQL with optimized queries
2. **Real-time Features**: Built-in real-time subscriptions
3. **Better Type Safety**: TypeScript types generated from schema
4. **Easier Management**: Web-based dashboard for database management
5. **Scalability**: Automatic scaling and backups
6. **Security**: Row-level security policies available
7. **API Generation**: Auto-generated REST and GraphQL APIs

## Next Steps

1. Set up Row Level Security (RLS) policies for data protection
2. Configure real-time subscriptions if needed
3. Set up database backups
4. Monitor performance and optimize queries
5. Consider implementing Supabase Auth for user management

## Support

For issues or questions:
1. Check Supabase documentation: [supabase.com/docs](https://supabase.com/docs)
2. Review API logs in Supabase dashboard
3. Check browser console for frontend errors
4. Verify environment variables are correctly set
