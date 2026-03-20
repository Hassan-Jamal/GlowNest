const fetch = require('node-fetch');

async function testLogin() {
  try {
    console.log('🧪 Testing Login API with correct credentials');
    console.log('=====================================\n');

    const response = await fetch('http://localhost:3000/api/auth/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email: 'admin@stylezone.com',
        password: 'admin123'
      })
    });

    console.log('📥 Response status:', response.status);
    console.log('📥 Response headers:', Object.fromEntries(response.headers.entries()));

    const responseText = await response.text();
    console.log('📥 Response body:');
    console.log('Raw response:', responseText);

    try {
      const jsonResponse = JSON.parse(responseText);
      console.log('✅ Parsed JSON response:', JSON.stringify(jsonResponse, null, 2));
      
      if (jsonResponse.success) {
        console.log('🎉 Login successful!');
        console.log('Token:', jsonResponse.data?.token ? 'Present' : 'Missing');
      } else {
        console.log('❌ Login failed:', jsonResponse.error);
      }
    } catch (parseError) {
      console.log('❌ Failed to parse response as JSON');
      console.log('Parse error:', parseError.message);
    }

  } catch (error) {
    console.error('❌ Request failed:', error.message);
  }
}

testLogin();
