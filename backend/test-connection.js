import fetch from 'node-fetch';

const API_BASE = 'https://final-year-project-mobile-app-backe.vercel.app';

async function testAPI() {
  try {
    console.log('Testing Vercel backend API...\n');
    console.log(`🔗 URL: ${API_BASE}/api/trains\n`);
    
    const response = await fetch(`${API_BASE}/api/trains`);
    
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }
    
    const data = await response.json();
    
    console.log('✓ Backend is responding!');
    console.log(`✓ Found ${data.length} trains`);
    
    if (data.length > 0) {
      console.log('\n📍 Sample train data:');
      console.log(JSON.stringify(data[0], null, 2));
    } else {
      console.log('\n⚠ No trains in database yet. Run testTrains.js to populate.');
    }
  } catch (error) {
    console.error('✗ Backend connection failed:', error.message);
    console.log('\nPossible issues:');
    console.log('1. Vercel deployment is down');
    console.log('2. MongoDB connection failed on Vercel');
    console.log('3. API routes not properly configured');
    console.log('\nCheck your Vercel deployment logs at:');
    console.log('https://vercel.com/dashboard');
  }
}

testAPI();
