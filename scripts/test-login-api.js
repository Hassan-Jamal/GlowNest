const https = require('https');
const http = require('http');

console.log('🧪 Testing Login API');
console.log('===================');
console.log('');

// Test data
const testData = {
  email: 'admin@easyshop.com',
  password: 'admin123'
};

const postData = JSON.stringify(testData);

const options = {
  hostname: 'localhost',
  port: 3000,
  path: '/api/auth/login',
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Content-Length': Buffer.byteLength(postData)
  }
};

console.log('📤 Sending request to:', `http://${options.hostname}:${options.port}${options.path}`);
console.log('📤 Request body:', testData);
console.log('');

const req = http.request(options, (res) => {
  console.log('📥 Response status:', res.statusCode);
  console.log('📥 Response headers:', res.headers);
  console.log('');

  let data = '';
  res.on('data', (chunk) => {
    data += chunk;
  });

  res.on('end', () => {
    console.log('📥 Response body:');
    try {
      const response = JSON.parse(data);
      console.log(JSON.stringify(response, null, 2));
      
      if (response.success) {
        console.log('');
        console.log('✅ Login successful!');
        console.log('🔑 Token received:', response.data.token ? 'Yes' : 'No');
      } else {
        console.log('');
        console.log('❌ Login failed:', response.error);
        console.log('');
        console.log('🔧 Possible solutions:');
        console.log('1. Check if .env.local file exists with Supabase credentials');
        console.log('2. Verify admin user exists in Supabase database');
        console.log('3. Check if development server is running (npm run dev)');
        console.log('4. Verify Supabase connection is working');
      }
    } catch (error) {
      console.log('Raw response:', data);
      console.log('❌ Failed to parse response:', error.message);
    }
  });
});

req.on('error', (error) => {
  console.log('❌ Request failed:', error.message);
  console.log('');
  console.log('🔧 Possible solutions:');
  console.log('1. Make sure development server is running: npm run dev');
  console.log('2. Check if port 3000 is available');
  console.log('3. Verify the API route exists');
});

req.write(postData);
req.end();
