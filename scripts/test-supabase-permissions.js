const { createClient } = require('@supabase/supabase-js');

// Supabase configuration
const supabaseUrl = 'https://ymzihdmtmsprcyabpwtf.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InltemloZG10bXNwcmN5YWJwd3RmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjE2MzQ4MzIsImV4cCI6MjA3NzIxMDgzMn0.bvw5DCHoHyvFK6LbocL8AkezenoZlbxQMo-smcw0WRM';

const supabase = createClient(supabaseUrl, supabaseKey);

async function testSupabasePermissions() {
  console.log('🔍 Testing Supabase Permissions');
  console.log('==============================');
  console.log('');

  try {
    // Test 1: Try to read from admins table
    console.log('1. Testing admins table access...');
    const { data: admins, error: adminsError } = await supabase
      .from('admins')
      .select('*');

    if (adminsError) {
      console.log('❌ Error accessing admins table:', adminsError.message);
      console.log('   Error code:', adminsError.code);
      console.log('   Error details:', adminsError.details);
      console.log('');
      
      if (adminsError.code === 'PGRST301' || adminsError.message.includes('permission')) {
        console.log('🔧 SOLUTION: Row Level Security (RLS) is blocking access');
        console.log('');
        console.log('📋 Run this SQL in Supabase SQL Editor to fix:');
        console.log('');
        console.log('-- Enable RLS on admins table');
        console.log('ALTER TABLE admins ENABLE ROW LEVEL SECURITY;');
        console.log('');
        console.log('-- Create policy to allow public read access (for API)');
        console.log('CREATE POLICY "Allow public read access to admins" ON admins');
        console.log('FOR SELECT USING (true);');
        console.log('');
        console.log('-- Or create a more secure policy for service role');
        console.log('CREATE POLICY "Allow service role full access to admins" ON admins');
        console.log('FOR ALL USING (auth.role() = \'service_role\');');
        console.log('');
      }
    } else {
      console.log('✅ Successfully accessed admins table');
      console.log(`   Found ${admins.length} admin(s)`);
      
      if (admins.length > 0) {
        console.log('   Sample admin:', {
          id: admins[0].id,
          email: admins[0].email,
          name: admins[0].name,
          role: admins[0].role
        });
      }
    }

    // Test 2: Try to read from other tables
    console.log('');
    console.log('2. Testing other table access...');
    
    const tables = ['products', 'collections', 'orders', 'contacts'];
    for (const table of tables) {
      const { data, error } = await supabase
        .from(table)
        .select('count', { count: 'exact', head: true });
      
      if (error) {
        console.log(`   ❌ ${table}: ${error.message}`);
      } else {
        console.log(`   ✅ ${table}: accessible`);
      }
    }

  } catch (error) {
    console.log('❌ Unexpected error:', error.message);
  }
}

testSupabasePermissions();
