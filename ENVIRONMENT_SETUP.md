# Environment Setup Guide

## Required Environment Variables

Create a `.env.local` file in the root directory with the following variables:

```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key

# JWT Secret (for authentication)
JWT_SECRET=your_jwt_secret_key_here

# Next.js Configuration
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your_nextauth_secret_here
```

## How to Get Supabase Credentials

1. Go to your Supabase project dashboard
2. Click on "Settings" in the sidebar
3. Click on "API" in the settings menu
4. Copy the following values:
   - **Project URL** → `NEXT_PUBLIC_SUPABASE_URL`
   - **anon public** key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - **service_role** key → `SUPABASE_SERVICE_ROLE_KEY`

## Database Setup

1. Run the SQL schema in your Supabase SQL editor:
   - Copy the contents of `supabase-schema.sql`
   - Paste it in the Supabase SQL editor
   - Click "Run" to execute the schema

2. Test the database connection:
   ```bash
   node scripts/test-db.js
   ```

## Login Credentials

After running the schema, you can login with:
- **Email**: `admin@stylezone.com`
- **Password**: `admin123`

## Troubleshooting

### "Invalid login or email" Error
- Make sure the `.env.local` file exists and has the correct Supabase credentials
- Verify the admin user was created by running the test script
- Check that the schema was run successfully in Supabase

### "Failed to save data" Error
- Ensure `SUPABASE_SERVICE_ROLE_KEY` is set correctly
- Check that the database tables exist
- Verify the API routes are working by checking the browser console

### Environment Variables Not Loading
- Make sure `.env.local` is in the root directory (same level as `package.json`)
- Restart the development server after creating/updating `.env.local`
- Check that there are no spaces around the `=` sign in the environment file
