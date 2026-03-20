// Test environment variables loading
require('dotenv').config({ path: '.env.local' });

console.log('🔍 Testing Environment Variables');
console.log('================================');
console.log('');

console.log('NEXT_PUBLIC_SUPABASE_URL:', process.env.NEXT_PUBLIC_SUPABASE_URL);
console.log('NEXT_PUBLIC_SUPABASE_ANON_KEY:', process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ? 'Set' : 'Not set');
console.log('JWT_SECRET:', process.env.JWT_SECRET);
console.log('NEXT_PUBLIC_API_URL:', process.env.NEXT_PUBLIC_API_URL);
console.log('');

// Test if the values are correct
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (supabaseUrl === 'https://ymzihdmtmsprcyabpwtf.supabase.co') {
  console.log('✅ Supabase URL is correct');
} else {
  console.log('❌ Supabase URL is incorrect or not set');
}

if (supabaseKey && supabaseKey.startsWith('eyJ')) {
  console.log('✅ Supabase key is set and looks correct');
} else {
  console.log('❌ Supabase key is incorrect or not set');
}

if (process.env.JWT_SECRET && process.env.JWT_SECRET !== 'your-secret-key-change-in-production') {
  console.log('✅ JWT Secret is set');
} else {
  console.log('❌ JWT Secret is not set or using default');
}

console.log('');
console.log('🔧 If any values are missing, check your .env.local file');
