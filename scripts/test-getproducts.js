const https = require('https');
const http = require('http');

console.log('🧪 Testing getProducts Function');
console.log('================================');
console.log('');

// Helper function to make HTTP requests
function makeRequest(options, postData = null) {
  return new Promise((resolve, reject) => {
    const req = http.request(options, (res) => {
      let data = '';
      res.on('data', (chunk) => {
        data += chunk;
      });
      res.on('end', () => {
        try {
          const response = JSON.parse(data);
          resolve({ status: res.statusCode, data: response });
        } catch (error) {
          resolve({ status: res.statusCode, data: data });
        }
      });
    });

    req.on('error', (error) => {
      reject(error);
    });

    if (postData) {
      req.write(postData);
    }
    req.end();
  });
}

async function testGetProducts() {
  try {
    // Test 1: Get all products
    console.log('1. Testing getProducts API endpoint...');
    const options = {
      hostname: 'localhost',
      port: 3000,
      path: '/api/products',
      method: 'GET',
      headers: {
        'Content-Type': 'application/json'
      }
    };

    const response = await makeRequest(options);
    console.log(`   Status: ${response.status}`);
    
    if (response.status === 200 && response.data.success) {
      console.log('   ✅ API endpoint working correctly');
      console.log(`   Products count: ${response.data.data.length}`);
      if (response.data.data.length > 0) {
        console.log(`   First product: ${response.data.data[0].name}`);
        console.log(`   Product ID: ${response.data.data[0].id}`);
      }
    } else {
      console.log('   ❌ API endpoint failed');
      console.log('   Error:', response.data.error || 'Unknown error');
      return;
    }

    console.log('');

    // Test 2: Test with filters
    console.log('2. Testing getProducts with filters...');
    const filterOptions = {
      hostname: 'localhost',
      port: 3000,
      path: '/api/products?type=stitched',
      method: 'GET',
      headers: {
        'Content-Type': 'application/json'
      }
    };

    const filterResponse = await makeRequest(filterOptions);
    console.log(`   Status: ${filterResponse.status}`);
    
    if (filterResponse.status === 200 && filterResponse.data.success) {
      console.log('   ✅ Filtered API endpoint working correctly');
      console.log(`   Filtered products count: ${filterResponse.data.data.length}`);
    } else {
      console.log('   ❌ Filtered API endpoint failed');
      console.log('   Error:', filterResponse.data.error || 'Unknown error');
    }

    console.log('');
    console.log('🎉 getProducts function test completed!');
    console.log('');
    console.log('📝 If the frontend is still showing "getProducts is not a function",');
    console.log('   the issue might be with the useProducts hook or component imports.');

  } catch (error) {
    console.log('❌ Test failed:', error.message);
  }
}

testGetProducts();
