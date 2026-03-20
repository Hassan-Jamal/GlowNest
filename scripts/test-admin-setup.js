const bcrypt = require('bcryptjs');

console.log('🔍 Admin Setup Test');
console.log('==================');
console.log('');

// Test 1: Check if admin user exists in database
console.log('1. Testing admin user in database...');
console.log('   Run this SQL in Supabase SQL Editor:');
console.log('');
console.log('   SELECT id, email, name, role, created_at FROM admins WHERE email = \'admin@easyshop.com\';');
console.log('');

// Test 2: Verify password hash
console.log('2. Testing password hash...');
const testPassword = 'admin123';
const storedHash = '$2b$10$mhPnBdV.xehPHV5zELqPG.jYECpzdx5ttfO6EcV0BF/DXRCVKgsAW';
const isValid = bcrypt.compareSync(testPassword, storedHash);
console.log(`   Password '${testPassword}' matches hash: ${isValid ? '✅ YES' : '❌ NO'}`);
console.log('');

// Test 3: Create new hash if needed
console.log('3. If password doesn\'t match, use this new hash:');
const newHash = bcrypt.hashSync(testPassword, 10);
console.log(`   New hash: ${newHash}`);
console.log('');

// Test 4: Environment variables check
console.log('4. Environment Variables Check:');
console.log('   Make sure your .env.local file contains:');
console.log('   - NEXT_PUBLIC_SUPABASE_URL=your-supabase-url');
console.log('   - NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-key');
console.log('   - JWT_SECRET=your-jwt-secret');
console.log('');

// Test 5: API endpoint test
console.log('5. Test API endpoint manually:');
console.log('   POST http://localhost:3000/api/auth/login');
console.log('   Body: {"email":"admin@easyshop.com","password":"admin123"}');
console.log('');

console.log('🔧 Troubleshooting Steps:');
console.log('========================');
console.log('1. Check if .env.local file exists and has correct Supabase credentials');
console.log('2. Verify admin user exists in Supabase database');
console.log('3. Check if password hash is correct');
console.log('4. Test API endpoint directly');
console.log('5. Check browser console for errors');
console.log('6. Check server console for errors');
console.log('');

console.log('📋 Complete Admin Setup SQL:');
console.log('============================');
console.log('-- Drop existing admin if exists');
console.log('DELETE FROM admins WHERE email = \'admin@easyshop.com\';');
console.log('');
console.log('-- Insert new admin user');
console.log(`INSERT INTO admins (email, password, name, role) VALUES`);
console.log(`('admin@easyshop.com', '${newHash}', 'Admin User', 'admin');`);
console.log('');
console.log('-- Verify admin was created');
console.log('SELECT id, email, name, role, created_at FROM admins WHERE email = \'admin@easyshop.com\';');
