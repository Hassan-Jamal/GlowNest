const bcrypt = require('bcryptjs');

console.log('🔐 Testing Password Hash');
console.log('=======================');
console.log('');

// Test the password with the hash from the database
const password = 'admin123';
const databaseHash = '$2b$10$mhPnBdV.xehPHV5zELqPG.jYECpzdx5ttfO6EcV0BF/DXRCVKgsAW'; // From our setup script
const newHash = '$2b$10$XppaO4v2EfvTRGJa3zvQWeNDBpuMT.vg5jmgoHNhsRlyCcS51Mu3i'; // From test script

console.log('Password to test:', password);
console.log('');

console.log('Testing with original hash:');
const originalMatch = bcrypt.compareSync(password, databaseHash);
console.log(`Result: ${originalMatch ? '✅ MATCH' : '❌ NO MATCH'}`);
console.log('');

console.log('Testing with new hash:');
const newMatch = bcrypt.compareSync(password, newHash);
console.log(`Result: ${newMatch ? '✅ MATCH' : '❌ NO MATCH'}`);
console.log('');

if (!originalMatch) {
  console.log('🔧 The password hash in the database is incorrect!');
  console.log('');
  console.log('📋 Solution: Update the admin user in Supabase with this SQL:');
  console.log('');
  console.log('UPDATE admins SET password = \'' + newHash + '\' WHERE email = \'admin@easyshop.com\';');
  console.log('');
  console.log('Or delete and recreate the admin user:');
  console.log('');
  console.log('DELETE FROM admins WHERE email = \'admin@easyshop.com\';');
  console.log('INSERT INTO admins (email, password, name, role) VALUES');
  console.log('(\'admin@easyshop.com\', \'' + newHash + '\', \'Admin User\', \'admin\');');
} else {
  console.log('✅ Password hash is correct. The issue might be elsewhere.');
  console.log('');
  console.log('🔧 Other possible issues:');
  console.log('1. JWT_SECRET not set in environment variables');
  console.log('2. API route not working properly');
  console.log('3. Database connection issues');
}
