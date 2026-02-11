import fetch from 'node-fetch';

const VERCEL_URL = 'https://final-year-project-mobile-app-backe.vercel.app';

console.log('🔍 MONGODB VERCEL CONNECTION DIAGNOSTICS\n');
console.log('=' .repeat(60));

async function testHealth() {
  console.log('\n📡 Testing Health Endpoint...');
  console.log(`URL: ${VERCEL_URL}/health\n`);
  
  try {
    const response = await fetch(`${VERCEL_URL}/health`);
    const data = await response.json();
    
    console.log('Response Status:', response.status);
    console.log('\nHealth Check Data:');
    console.log(JSON.stringify(data, null, 2));
    
    if (data.mongodb && data.mongodb.connected) {
      console.log('\n✅ MONGODB IS CONNECTED!');
      console.log('  Database:', data.mongodb.database);
      console.log('  Host:', data.mongodb.host);
      return true;
    } else {
      console.log('\n❌ MONGODB IS NOT CONNECTED!');
      console.log('  Ready State:', data.mongodb?.readyState);
      console.log('  0 = disconnected, 1 = connected, 2 = connecting, 3 = disconnecting');
      return false;
    }
  } catch (error) {
    console.log('\n❌ FAILED TO FETCH HEALTH CHECK');
    console.log('Error:', error.message);
    return false;
  }
}

async function testRoot() {
  console.log('\n📡 Testing Root Endpoint...');
  console.log(`URL: ${VERCEL_URL}/\n`);
  
  try {
    const response = await fetch(`${VERCEL_URL}/`);
    const data = await response.json();
    
    console.log('Response Status:', response.status);
    console.log('\nRoot Data:');
    console.log(JSON.stringify(data, null, 2));
    
    console.log('\n  MongoDB Status:', data.mongodb);
    console.log('  Database:', data.database);
  } catch (error) {
    console.log('\n❌ FAILED TO FETCH ROOT');
    console.log('Error:', error.message);
  }
}

async function testTrains() {
  console.log('\n📡 Testing Trains API...');
  console.log(`URL: ${VERCEL_URL}/api/trains\n`);
  
  try {
    const response = await fetch(`${VERCEL_URL}/api/trains`);
    
    if (!response.ok) {
      const text = await response.text();
      console.log('❌ FAILED - Status:', response.status);
      console.log('Response:', text.substring(0, 200));
      return false;
    }
    
    const data = await response.json();
    console.log('✅ SUCCESS - Status:', response.status);
    console.log('  Trains found:', data.length);
    
    if (data.length > 0) {
      console.log('  Sample train:', data[0].trainName);
    }
    
    return true;
  } catch (error) {
    console.log('❌ FAILED');
    console.log('Error:', error.message);
    return false;
  }
}

async function runDiagnostics() {
  // Test all endpoints
  const healthOk = await testHealth();
  await testRoot();
  const trainsOk = await testTrains();
  
  // Summary
  console.log('\n' + '='.repeat(60));
  console.log('📊 SUMMARY & NEXT STEPS\n');
  
  if (healthOk && trainsOk) {
    console.log('✅ EVERYTHING WORKING!');
    console.log('\nYour Vercel deployment is fully functional.');
    console.log('MongoDB is connected and API is responding.');
    console.log('\nNext steps:');
    console.log('1. Update frontend .env to use Vercel URL');
    console.log('2. Restart frontend dev server');
    console.log('3. Your app should work!');
  } else if (!healthOk) {
    console.log('❌ MONGODB NOT CONNECTED\n');
    console.log('Common causes:');
    console.log('\n1. MongoDB Atlas IP Whitelist');
    console.log('   → Go to MongoDB Atlas → Network Access');
    console.log('   → Add IP Address: 0.0.0.0/0 (Allow all)');
    console.log('\n2. Environment Variables Not Set');
    console.log('   → Go to Vercel Dashboard → Settings → Environment Variables');
    console.log('   → Add: MONGO_URI with your connection string');
    console.log('\n3. Wrong Connection String');
    console.log('   → Make sure it includes database name: /trainTracking');
    console.log('   → Example: mongodb+srv://user:pass@cluster.net/trainTracking?...');
    console.log('\n4. MongoDB Credentials Invalid');
    console.log('   → Check username/password in connection string');
    console.log('\nSee MONGODB_VERCEL_FIX.md for detailed solutions.');
  } else if (!trainsOk) {
    console.log('❌ API ENDPOINTS NOT WORKING\n');
    console.log('MongoDB is connected but API routes failing.');
    console.log('Check Vercel deployment logs for errors.');
  }
  
  console.log('\n' + '='.repeat(60));
  console.log('\n💡 Check Vercel Logs:');
  console.log('https://vercel.com/dashboard → Your Project → Deployments → Function Logs\n');
}

runDiagnostics();