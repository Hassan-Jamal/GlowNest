const { createClient } = require('@supabase/supabase-js')

const supabaseUrl = 'https://ymzihdmtmsprcyabpwtf.supabase.co'
const supabaseServiceKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InltemloZG10bXNwcmN5YWJwd3RmIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc2MTYzNDgzMiwiZXhwIjoyMDc3MjEwODMyfQ.2tDJIh7JOZzmQ2wtAz612vaCFfGT8_y8rtqRHNvQrDM'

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
    
    console.log('\n🎉 Database connection successful!')
    
  } catch (error) {
    console.error('❌ Database test failed:', error.message)
  }
}

testDatabase()
