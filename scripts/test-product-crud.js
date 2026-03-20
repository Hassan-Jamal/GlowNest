const https = require('https');
const http = require('http');

console.log('🧪 Testing Product CRUD Operations');
console.log('==================================');
console.log('');

// Test data
const testProduct = {
  name: 'Test Product',
  description: 'This is a test product for CRUD operations',
  price: 1000,
  image: 'https://example.com/test.jpg',
  category: 'women',
  collection: 'Test Collection',
  type: 'stitched',
  in_stock: true,
  sizes: ['M', 'L'],
  colors: ['Red', 'Blue']
};

let createdProductId = null;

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

async function testProductCRUD() {
  try {
    // Test 1: Create Product
    console.log('1. Testing CREATE product...');
    const createOptions = {
      hostname: 'localhost',
      port: 3000,
      path: '/api/products',
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(JSON.stringify(testProduct))
      }
    };

    const createResponse = await makeRequest(createOptions, JSON.stringify(testProduct));
    console.log(`   Status: ${createResponse.status}`);
    console.log('   Response:', JSON.stringify(createResponse.data, null, 2));
    
    if (createResponse.status === 201 && createResponse.data.success) {
      createdProductId = createResponse.data.data.id;
      console.log('   ✅ Product created successfully');
      console.log(`   Product ID: ${createdProductId}`);
    } else {
      console.log('   ❌ Failed to create product');
      console.log('   Error:', createResponse.data.error);
      return;
    }

    console.log('');

    // Test 2: Read Product
    console.log('2. Testing READ product...');
    const readOptions = {
      hostname: 'localhost',
      port: 3000,
      path: `/api/products/${createdProductId}`,
      method: 'GET',
      headers: {
        'Content-Type': 'application/json'
      }
    };

    const readResponse = await makeRequest(readOptions);
    console.log(`   Status: ${readResponse.status}`);
    
    if (readResponse.status === 200 && readResponse.data.success) {
      console.log('   ✅ Product read successfully');
      console.log(`   Product Name: ${readResponse.data.data.name}`);
    } else {
      console.log('   ❌ Failed to read product');
      console.log('   Error:', readResponse.data.error);
    }

    console.log('');

    // Test 3: Update Product
    console.log('3. Testing UPDATE product...');
    const updateData = {
      ...testProduct,
      name: 'Updated Test Product',
      price: 1500
    };

    const updateOptions = {
      hostname: 'localhost',
      port: 3000,
      path: `/api/products/${createdProductId}`,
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

    // Test 4: Delete Product
    console.log('4. Testing DELETE product...');
    const deleteOptions = {
      hostname: 'localhost',
      port: 3000,
      path: `/api/products/${createdProductId}`,
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json'
      }
    };

    const deleteResponse = await makeRequest(deleteOptions);
    console.log(`   Status: ${deleteResponse.status}`);
    
    if (deleteResponse.status === 200 && deleteResponse.data.success) {
      console.log('   ✅ Product deleted successfully');
    } else {
      console.log('   ❌ Failed to delete product');
      console.log('   Error:', deleteResponse.data.error);
    }

    console.log('');
    console.log('🎉 Product CRUD operations test completed!');

  } catch (error) {
    console.log('❌ Test failed:', error.message);
  }
}

testProductCRUD();
