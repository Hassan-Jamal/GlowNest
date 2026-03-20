# 🔐 Admin Dashboard Setup Guide

## Step 1: Create Environment Variables

Create a `.env.local` file in your project root with the following content:

```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=your-supabase-project-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key

# JWT Secret for admin authentication
JWT_SECRET=your-secret-key-change-in-production-easyshop-2024

# API Configuration
NEXT_PUBLIC_API_URL=/api
```

### How to get Supabase credentials:
1. Go to [supabase.com](https://supabase.com)
2. Create a new project or select existing one
3. Go to **Settings → API**
4. Copy:
   - **Project URL** → Replace `your-supabase-project-url`
   - **Anon public key** → Replace `your-supabase-anon-key`

## Step 2: Set up Supabase Database

### 2.1 Run the Database Schema
1. Go to your Supabase project dashboard
2. Navigate to **SQL Editor**
3. Copy and paste the entire content from `supabase-schema.sql`
4. Click **Run** to create all tables

### 2.2 Add Admin User
Run this SQL in the Supabase SQL Editor:

```sql
-- Insert admin user into Supabase
INSERT INTO admins (email, password, name, role) VALUES
('admin@easyshop.com', '$2b$10$mhPnBdV.xehPHV5zELqPG.jYECpzdx5ttfO6EcV0BF/DXRCVKgsAW', 'Admin User', 'admin');

-- Verify the admin was created
SELECT id, email, name, role, created_at FROM admins WHERE email = 'admin@easyshop.com';
```

## Step 3: Start the Development Server

```bash
npm run dev
```

## Step 4: Access Admin Dashboard

1. Go to `http://localhost:3000/admin/login`
2. Use these credentials:
   - **Email:** `admin@easyshop.com`
   - **Password:** `admin123`

## Step 5: Test Admin Features

### ✅ Product Management
- View all products at `/admin`
- Add new products at `/admin/add-product`
- Edit existing products at `/admin/edit/[id]`
- Delete products with confirmation

### ✅ Order Management
- View all orders at `/admin/orders`
- Update order status
- Search and filter orders

### ✅ Authentication
- Secure login with JWT tokens
- Automatic logout on token expiration
- Protected admin routes

## Troubleshooting

### ❌ "supabaseUrl is required" Error
- Make sure `.env.local` file exists
- Check that environment variables are correctly set
- Restart the development server after creating `.env.local`

### ❌ "Invalid credentials" Error
- Verify admin user was created in Supabase
- Check the SQL query was executed successfully
- Ensure password hash is correct

### ❌ Database Connection Issues
- Verify Supabase project is active
- Check API keys are correct
- Ensure database schema was created properly

## Admin Credentials Summary

- **Email:** admin@easyshop.com
- **Password:** admin123
- **Role:** admin
- **Hashed Password:** $2b$10$mhPnBdV.xehPHV5zELqPG.jYECpzdx5ttfO6EcV0BF/DXRCVKgsAW

## Security Notes

- Change the default password in production
- Use a strong JWT_SECRET
- Never commit `.env.local` to version control
- Consider implementing 2FA for production use

---

**Need Help?** Check the console for detailed error messages and ensure all steps are completed correctly.
