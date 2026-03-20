require('dotenv').config({ path: '.env.local' })

console.log('Environment Variables:')
console.log('NEXT_PUBLIC_SUPABASE_URL:', process.env.NEXT_PUBLIC_SUPABASE_URL)
console.log('SUPABASE_SERVICE_ROLE_KEY:', process.env.SUPABASE_SERVICE_ROLE_KEY ? 'Present' : 'Missing')
console.log('JWT_SECRET:', process.env.JWT_SECRET ? 'Present' : 'Missing')
