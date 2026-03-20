const { createClient } = require('@supabase/supabase-js');

// Supabase configuration
const supabaseUrl = 'https://ymzihdmtmsprcyabpwtf.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InltemloZG10bXNwcmN5YWJwd3RmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjE2MzQ4MzIsImV4cCI6MjA3NzIxMDgzMn0.bvw5DCHoHyvFK6LbocL8AkezenoZlbxQMo-smcw0WRM';

const supabase = createClient(supabaseUrl, supabaseKey);

async function testFetchProducts() {
  console.log('🔍 Testing Product Fetch');
  console.log('========================');
  console.log('');

  try {
    // Test 1: Fetch products from database
    console.log('1. Fetching products from Supabase...');
    const { data: products, error } = await supabase
      .from('products')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.log('❌ Error fetching products:', error.message);
      return;
    }

    console.log(`✅ Found ${products.length} products`);
    console.log('');

    if (products.length > 0) {
      console.log('📋 Sample product structure:');
      const sampleProduct = products[0];
      console.log(JSON.stringify(sampleProduct, null, 2));
      console.log('');

      console.log('🔍 Product ID analysis:');
      console.log(`ID field: ${sampleProduct.id}`);
      console.log(`ID type: ${typeof sampleProduct.id}`);
      console.log(`ID is undefined: ${sampleProduct.id === undefined}`);
      console.log(`ID is null: ${sampleProduct.id === null}`);
      console.log(`ID is empty string: ${sampleProduct.id === ''}`);
      console.log('');

      // Test 2: Test API endpoint
      console.log('2. Testing API endpoint...');
      const http = require('http');
      
      const options = {
        hostname: 'localhost',
        port: 3000,
        path: '/api/products',
        method: 'GET',
        headers: {
          'Content-Type': 'application/json'
        }
      };

      const req = http.request(options, (res) => {
        let data = '';
        res.on('data', (chunk) => {
          data += chunk;
        });
        res.on('end', () => {
          try {
            const response = JSON.parse(data);
            console.log(`API Status: ${res.statusCode}`);
            if (response.success && response.data) {
              console.log(`API returned ${response.data.length} products`);
              if (response.data.length > 0) {
                console.log('API Sample product:');
                console.log(JSON.stringify(response.data[0], null, 2));
              }
            } else {
              console.log('API Error:', response.error);
            }
          } catch (error) {
            console.log('API Response parse error:', error.message);
            console.log('Raw response:', data);
          }
        });
      });

      req.on('error', (error) => {
        console.log('❌ API request failed:', error.message);
        console.log('Make sure the development server is running (npm run dev)');
      });

      req.end();
    } else {
      console.log('ℹ️  No products found in database');
      console.log('You may need to add some products first');
    }

  } catch (error) {
    console.log('❌ Unexpected error:', error.message);
  }
}

testFetchProducts();
