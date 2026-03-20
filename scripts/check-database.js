const { createClient } = require('@supabase/supabase-js');

// Supabase configuration
const supabaseUrl = 'https://ymzihdmtmsprcyabpwtf.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InltemloZG10bXNwcmN5YWJwd3RmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjE2MzQ4MzIsImV4cCI6MjA3NzIxMDgzMn0.bvw5DCHoHyvFK6LbocL8AkezenoZlbxQMo-smcw0WRM';

const supabase = createClient(supabaseUrl, supabaseKey);

async function checkDatabase() {
  console.log('🔍 Checking Supabase Database');
  console.log('============================');
  console.log('');

  try {
    // Check if admins table exists and has data
    console.log('1. Checking admins table...');
    const { data: admins, error: adminsError } = await supabase
      .from('admins')
      .select('*');

    if (adminsError) {
      console.log('❌ Error accessing admins table:', adminsError.message);
      console.log('');
      console.log('🔧 Solution: Run the supabase-schema.sql file in your Supabase SQL Editor');
      return;
    }

    console.log(`✅ Admins table accessible. Found ${admins.length} admin(s)`);
    
    if (admins.length === 0) {
      console.log('❌ No admin users found in database');
      console.log('');
      console.log('🔧 Solution: Run this SQL in Supabase SQL Editor:');
      console.log('');
      console.log('INSERT INTO admins (email, password, name, role) VALUES');
      console.log('(\'admin@easyshop.com\', \'$2b$10$XppaO4v2EfvTRGJa3zvQWeNDBpuMT.vg5jmgoHNhsRlyCcS51Mu3i\', \'Admin User\', \'admin\');');
      console.log('');
    } else {
      console.log('📋 Current admin users:');
      admins.forEach((admin, index) => {
        console.log(`   ${index + 1}. ${admin.email} (${admin.role})`);
      });
      console.log('');

      // Check specifically for our admin user
      const targetAdmin = admins.find(admin => admin.email === 'admin@easyshop.com');
      if (targetAdmin) {
        console.log('✅ Target admin user found:', targetAdmin.email);
        console.log('   ID:', targetAdmin.id);
        console.log('   Name:', targetAdmin.name);
        console.log('   Role:', targetAdmin.role);
        console.log('   Created:', targetAdmin.created_at);
      } else {
        console.log('❌ Target admin user (admin@easyshop.com) not found');
        console.log('');
        console.log('🔧 Solution: Add the admin user with this SQL:');
        console.log('');
        console.log('INSERT INTO admins (email, password, name, role) VALUES');
        console.log('(\'admin@easyshop.com\', \'$2b$10$XppaO4v2EfvTRGJa3zvQWeNDBpuMT.vg5jmgoHNhsRlyCcS51Mu3i\', \'Admin User\', \'admin\');');
      }
    }

    // Check other tables
    console.log('');
    console.log('2. Checking other tables...');
    
    const tables = ['products', 'collections', 'orders', 'contacts'];
    for (const table of tables) {
      const { data, error } = await supabase
        .from(table)
        .select('count', { count: 'exact', head: true });
      
      if (error) {
        console.log(`   ❌ ${table}: ${error.message}`);
      } else {
        console.log(`   ✅ ${table}: ${data.length} records`);
      }
    }

  } catch (error) {
    console.log('❌ Database connection failed:', error.message);
    console.log('');
    console.log('🔧 Possible solutions:');
    console.log('1. Check if Supabase project is active');
    console.log('2. Verify API keys are correct');
    console.log('3. Check if database schema was created');
  }
}

checkDatabase();
