const https = require('https');
const http = require('http');

console.log('🧪 Testing Product Page Functionality');
console.log('=====================================');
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

async function testProductPage() {
  try {
    // Test 1: Get all products to find a valid ID
    console.log('1. Fetching products to get a valid product ID...');
    const getProductsOptions = {
      hostname: 'localhost',
      port: 3000,
      path: '/api/products',
      method: 'GET',
      headers: {
        'Content-Type': 'application/json'
      }
    };

    const productsResponse = await makeRequest(getProductsOptions);
    console.log(`   Status: ${productsResponse.status}`);
    
    if (productsResponse.status === 200 && productsResponse.data.success && productsResponse.data.data.length > 0) {
      const productId = productsResponse.data.data[0].id;
      console.log('   ✅ Products fetched successfully');
      console.log(`   Using product ID: ${productId}`);
      console.log(`   Product name: ${productsResponse.data.data[0].name}`);

      console.log('');

      // Test 2: Test individual product fetch
      console.log('2. Testing individual product fetch...');
      const getProductOptions = {
        hostname: 'localhost',
        port: 3000,
        path: `/api/products/${productId}`,
        method: 'GET',
        headers: {
          'Content-Type': 'application/json'
        }
      };

      const productResponse = await makeRequest(getProductOptions);
      console.log(`   Status: ${productResponse.status}`);
      
      if (productResponse.status === 200 && productResponse.data.success) {
        console.log('   ✅ Individual product fetch successful');
        console.log(`   Product name: ${productResponse.data.data.name}`);
        console.log(`   Product price: ${productResponse.data.data.price}`);
        console.log(`   Product type: ${productResponse.data.data.type}`);
      } else {
        console.log('   ❌ Individual product fetch failed');
        console.log('   Error:', productResponse.data.error || 'Unknown error');
      }

      console.log('');
      console.log('🎉 Product page functionality test completed!');
      console.log('');
      console.log('📝 To test the product page in browser:');
      console.log(`   Visit: http://localhost:3000/product/${productId}`);

    } else {
      console.log('   ❌ Failed to fetch products');
      console.log('   Error:', productsResponse.data.error || 'Unknown error');
    }

  } catch (error) {
    console.log('❌ Test failed:', error.message);
  }
}

testProductPage();
