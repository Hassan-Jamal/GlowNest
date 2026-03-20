const https = require('https');
const http = require('http');

console.log('🧪 Testing Order Creation');
console.log('=========================');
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

async function testOrderCreation() {
  try {
    // Test order data with correct field names
    const orderData = {
      customer_name: "Test Customer",
      email: "test@example.com",
      phone: "1234567890",
      address: "123 Test Street, Test City, 12345",
      city: "Test City",
      postal_code: "12345",
      items: [
        {
          productId: "test-product-id",
          quantity: 2,
          price: 1000
        }
      ],
      total_amount: 2500,
      status: "pending"
    };

    console.log('1. Testing order creation with correct field names...');
    console.log('   Order data:', JSON.stringify(orderData, null, 2));

    const options = {
      hostname: 'localhost',
      port: 3000,
      path: '/api/orders',
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(JSON.stringify(orderData))
      }
    };

    const response = await makeRequest(options, JSON.stringify(orderData));
    console.log(`   Status: ${response.status}`);
    
    if (response.status === 201 && response.data.success) {
      console.log('   ✅ Order created successfully!');
      console.log(`   Order ID: ${response.data.data.id}`);
      console.log(`   Customer: ${response.data.data.customer_name}`);
      console.log(`   Total: ${response.data.data.total_amount}`);
    } else {
      console.log('   ❌ Order creation failed');
      console.log('   Error:', response.data.error || 'Unknown error');
    }

    console.log('');

    // Test 2: Get all orders to verify
    console.log('2. Fetching all orders to verify...');
    const getOptions = {
      hostname: 'localhost',
      port: 3000,
      path: '/api/orders',
      method: 'GET',
      headers: {
        'Content-Type': 'application/json'
      }
    };

    const getResponse = await makeRequest(getOptions);
    console.log(`   Status: ${getResponse.status}`);
    
    if (getResponse.status === 200 && getResponse.data.success) {
      console.log('   ✅ Orders fetched successfully');
      console.log(`   Total orders: ${getResponse.data.data.length}`);
      if (getResponse.data.data.length > 0) {
        console.log(`   Latest order: ${getResponse.data.data[0].customer_name}`);
      }
    } else {
      console.log('   ❌ Failed to fetch orders');
      console.log('   Error:', getResponse.data.error || 'Unknown error');
    }

    console.log('');
    console.log('🎉 Order creation test completed!');

  } catch (error) {
    console.log('❌ Test failed:', error.message);
  }
}

testOrderCreation();
