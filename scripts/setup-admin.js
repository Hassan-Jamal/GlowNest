const bcrypt = require('bcryptjs');

// Admin credentials to add to Supabase
const adminCredentials = {
  email: 'admin@easyshop.com',
  password: 'admin123',
  name: 'Admin User',
  role: 'admin'
};

// Hash the password
const hashedPassword = bcrypt.hashSync(adminCredentials.password, 10);

console.log('🔐 Admin Credentials Setup');
console.log('========================');
console.log('');
console.log('Email:', adminCredentials.email);
console.log('Password:', adminCredentials.password);
console.log('');
console.log('📋 SQL to run in Supabase SQL Editor:');
console.log('');
console.log('-- Insert admin user into Supabase');
console.log('INSERT INTO admins (email, password, name, role) VALUES');
console.log(`('${adminCredentials.email}', '${hashedPassword}', '${adminCredentials.name}', '${adminCredentials.role}');`);
console.log('');
console.log('-- Verify the admin was created');
console.log('SELECT id, email, name, role, created_at FROM admins WHERE email = \'' + adminCredentials.email + '\';');
console.log('');
console.log('✅ Copy and paste the INSERT statement above into your Supabase SQL Editor');
console.log('✅ Then run the SELECT statement to verify the admin was created');
