const https = require('https');
const http = require('http');

console.log('🧪 Testing Edit Form Functionality');
console.log('==================================');
console.log('');

// Test data
const testProductId = '1d3a0544-de5b-4157-9b59-c2bb0e7aaddd'; // Use existing product ID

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

async function testEditForm() {
  try {
    // Test 1: Get the product to edit
    console.log('1. Fetching product for editing...');
    const getOptions = {
      hostname: 'localhost',
      port: 3000,
      path: `/api/products/${testProductId}`,
      method: 'GET',
      headers: {
        'Content-Type': 'application/json'
      }
    };

    const getResponse = await makeRequest(getOptions);
    console.log(`   Status: ${getResponse.status}`);
    
    if (getResponse.status === 200 && getResponse.data.success) {
      console.log('   ✅ Product fetched successfully');
      console.log(`   Product Name: ${getResponse.data.data.name}`);
      console.log(`   Product Price: ${getResponse.data.data.price}`);
    } else {
      console.log('   ❌ Failed to fetch product');
      console.log('   Error:', getResponse.data.error);
      return;
    }

    console.log('');

    // Test 2: Update the product
    console.log('2. Testing product update...');
    const updateData = {
      ...getResponse.data.data,
      name: 'Updated Test Product Name',
      price: 2500,
      description: 'This is an updated description for testing'
    };

    const updateOptions = {
      hostname: 'localhost',
      port: 3000,
      path: `/api/products/${testProductId}`,
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(JSON.stringify(updateData))
      }
    };

    const updateResponse = await makeRequest(updateOptions, JSON.stringify(updateData));
    console.log(`   Status: ${updateResponse.status}`);
    
    if (updateResponse.status === 200 && updateResponse.data.success) {
      console.log('   ✅ Product updated successfully');
      console.log(`   Updated Name: ${updateResponse.data.data.name}`);
      console.log(`   Updated Price: ${updateResponse.data.data.price}`);
    } else {
      console.log('   ❌ Failed to update product');
      console.log('   Error:', updateResponse.data.error);
    }

    console.log('');
    console.log('🎉 Edit form functionality test completed!');
    console.log('');
    console.log('📝 Note: If the form is still resetting in the browser,');
    console.log('   the issue might be with React Hook Form state management.');
    console.log('   Check the browser console for any errors.');

  } catch (error) {
    console.log('❌ Test failed:', error.message);
  }
}

testEditForm();
