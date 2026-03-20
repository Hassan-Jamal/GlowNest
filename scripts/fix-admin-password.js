const { createClient } = require('@supabase/supabase-js');
const bcrypt = require('bcryptjs');

// Supabase configuration
const supabaseUrl = 'https://ymzihdmtmsprcyabpwtf.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InltemloZG10bXNwcmN5YWJwd3RmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjE2MzQ4MzIsImV4cCI6MjA3NzIxMDgzMn0.bvw5DCHoHyvFK6LbocL8AkezenoZlbxQMo-smcw0WRM';

const supabase = createClient(supabaseUrl, supabaseKey);

async function fixAdminPassword() {
  console.log('🔧 Fixing Admin Password');
  console.log('========================');
  console.log('');

  const email = 'admin@easyshop.com';
  const password = 'admin123';

  try {
    // Get current admin data
    console.log('1. Getting current admin data...');
    const { data: admin, error: fetchError } = await supabase
      .from('admins')
      .select('*')
      .eq('email', email)
      .single();

    if (fetchError) {
      console.log('❌ Error fetching admin:', fetchError.message);
      return;
    }

    console.log('✅ Admin found:', {
      id: admin.id,
      email: admin.email,
      name: admin.name,
      role: admin.role
    });

    console.log('Current password hash:', admin.password);
    console.log('');

    // Test current password
    console.log('2. Testing current password...');
    const currentPasswordValid = await bcrypt.compare(password, admin.password);
    console.log(`Current password valid: ${currentPasswordValid ? '✅ YES' : '❌ NO'}`);

    if (!currentPasswordValid) {
      console.log('');
      console.log('3. Generating new password hash...');
      const newHash = bcrypt.hashSync(password, 10);
      console.log('New password hash:', newHash);

      console.log('');
      console.log('4. Updating admin password...');
      const { error: updateError } = await supabase
        .from('admins')
        .update({ password: newHash })
        .eq('email', email);

      if (updateError) {
        console.log('❌ Error updating password:', updateError.message);
        console.log('');
        console.log('🔧 Manual fix required. Run this SQL in Supabase:');
        console.log('');
        console.log(`UPDATE admins SET password = '${newHash}' WHERE email = '${email}';`);
        return;
      }

      console.log('✅ Password updated successfully!');

      console.log('');
      console.log('5. Verifying new password...');
      const { data: updatedAdmin, error: verifyError } = await supabase
        .from('admins')
        .select('*')
        .eq('email', email)
        .single();

      if (verifyError) {
        console.log('❌ Error verifying update:', verifyError.message);
        return;
      }

      const newPasswordValid = await bcrypt.compare(password, updatedAdmin.password);
      console.log(`New password valid: ${newPasswordValid ? '✅ YES' : '❌ NO'}`);

      if (newPasswordValid) {
        console.log('');
        console.log('🎉 Admin password fixed successfully!');
        console.log('You can now login with:');
        console.log('Email: admin@easyshop.com');
        console.log('Password: admin123');
      } else {
        console.log('❌ Password verification failed');
      }
    } else {
      console.log('✅ Password is already correct!');
    }

  } catch (error) {
    console.log('❌ Error:', error.message);
  }
}

fixAdminPassword();
