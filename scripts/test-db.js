const { createClient } = require('@supabase/supabase-js')
require('dotenv').config({ path: '.env.local' })

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY

if (!supabaseUrl || !supabaseServiceKey) {
  console.error('❌ Missing environment variables!')
  console.error('Please create a .env.local file with:')
  console.error('NEXT_PUBLIC_SUPABASE_URL=your_supabase_url')
  console.error('SUPABASE_SERVICE_ROLE_KEY=your_service_role_key')
  process.exit(1)
}

const supabase = createClient(supabaseUrl, supabaseServiceKey)

async function testDatabase() {
  try {
    console.log('🔍 Testing database connection...')
    
    // Test admins table
    const { data: admins, error: adminError } = await supabase
      .from('admins')
      .select('*')
    
    if (adminError) {
      console.error('❌ Error fetching admins:', adminError.message)
      return
    }
    
    console.log('✅ Admins table accessible')
    console.log('📊 Found', admins.length, 'admin(s)')
    
    if (admins.length > 0) {
      console.log('👤 Admin details:')
      admins.forEach(admin => {
        console.log(`  - Email: ${admin.email}`)
        console.log(`  - Name: ${admin.name}`)
        console.log(`  - Role: ${admin.role}`)
      })
    } else {
      console.log('⚠️  No admins found! You may need to run the schema.')
    }
    
    // Test customers table
    const { data: customers, error: customerError } = await supabase
      .from('customers')
      .select('*')
    
    if (customerError) {
      console.error('❌ Error fetching customers:', customerError.message)
    } else {
      console.log('✅ Customers table accessible')
      console.log('📊 Found', customers.length, 'customer(s)')
    }
    
    // Test products table
    const { data: products, error: productError } = await supabase
      .from('products')
      .select('*')
    
    if (productError) {
      console.error('❌ Error fetching products:', productError.message)
    } else {
      console.log('✅ Products table accessible')
      console.log('📊 Found', products.length, 'product(s)')
    }
    
    // Test orders table
    const { data: orders, error: orderError } = await supabase
      .from('orders')
      .select('*')
    
    if (orderError) {
      console.error('❌ Error fetching orders:', orderError.message)
    } else {
      console.log('✅ Orders table accessible')
      console.log('📊 Found', orders.length, 'order(s)')
    }
    
    console.log('\n🎉 Database connection successful!')
    
  } catch (error) {
    console.error('❌ Database test failed:', error.message)
  }
}

testDatabase()
