const { createClient } = require('@supabase/supabase-js');
const bcrypt = require('bcryptjs');

// Test the exact same logic as the API route
const supabaseUrl = 'https://ymzihdmtmsprcyabpwtf.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InltemloZG10bXNwcmN5YWJwd3RmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjE2MzQ4MzIsImV4cCI6MjA3NzIxMDgzMn0.bvw5DCHoHyvFK6LbocL8AkezenoZlbxQMo-smcw0WRM';

const supabase = createClient(supabaseUrl, supabaseKey);

async function testLoginLogic() {
  console.log('🧪 Testing Login Logic (Same as API Route)');
  console.log('==========================================');
  console.log('');

  const email = 'admin@easyshop.com';
  const password = 'admin123';

  try {
    console.log('1. Querying admins table...');
    const { data: admin, error } = await supabase
      .from('admins')
      .select('*')
      .eq('email', email)
      .single();

    if (error) {
      console.log('❌ Database error:', error.message);
      return;
    }

    if (!admin) {
      console.log('❌ Admin not found');
      return;
    }

    console.log('✅ Admin found:', {
      id: admin.id,
      email: admin.email,
      name: admin.name,
      role: admin.role
    });

    console.log('');
    console.log('2. Testing password...');
    const isPasswordValid = await bcrypt.compare(password, admin.password);
    console.log(`Password valid: ${isPasswordValid ? '✅ YES' : '❌ NO'}`);

    if (isPasswordValid) {
      console.log('');
      console.log('3. Generating JWT token...');
      const jwt = require('jsonwebtoken');
      const JWT_SECRET = 'your-secret-key-change-in-production-easyshop-2024';
      
      const token = jwt.sign(
        {
          id: admin.id,
          email: admin.email,
          role: admin.role,
        },
        JWT_SECRET,
        { expiresIn: "7d" },
      );

      console.log('✅ Token generated successfully');
      console.log('Token preview:', token.substring(0, 50) + '...');
      console.log('');
      console.log('🎉 Login logic works perfectly!');
      console.log('');
      console.log('🔧 The issue might be:');
      console.log('1. Server not restarted after .env.local changes');
      console.log('2. API route not using the correct environment variables');
      console.log('3. Caching issues');
    } else {
      console.log('❌ Password validation failed');
    }

  } catch (error) {
    console.log('❌ Error:', error.message);
  }
}

testLoginLogic();
