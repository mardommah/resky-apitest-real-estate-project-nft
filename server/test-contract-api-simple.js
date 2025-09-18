// Simple test script for smart contract API endpoints
const axios = require('axios');

// Server URL - adjust if your server runs on a different port
const SERVER_URL = 'http://localhost:4000';

console.log('🧪 Testing Smart Contract API Endpoints...\n');

// Test getting contract name
async function testNameEndpoint() {
  try {
    console.log('1. Testing /api/v1/name endpoint...');
    const response = await axios.get(`${SERVER_URL}/api/v1/name`);
    console.log('   ✅ Success:', response.data);
  } catch (error) {
    console.log('   ❌ Error:', error.response ? error.response.data : error.message);
  }
}

// Test getting contract symbol
async function testSymbolEndpoint() {
  try {
    console.log('\n2. Testing /api/v1/symbol endpoint...');
    const response = await axios.get(`${SERVER_URL}/api/v1/symbol`);
    console.log('   ✅ Success:', response.data);
  } catch (error) {
    console.log('   ❌ Error:', error.response ? error.response.data : error.message);
  }
}

// Test getting balance
async function testBalanceEndpoint() {
  try {
    console.log('\n3. Testing /api/v1/balance/:address endpoint...');
    // Using a sample address for testing
    const testAddress = '0x0000000000000000000000000000000000000000';
    const response = await axios.get(`${SERVER_URL}/api/v1/balance/${testAddress}`);
    console.log('   ✅ Success:', response.data);
  } catch (error) {
    console.log('   ❌ Error:', error.response ? error.response.data : error.message);
  }
}

// Test getting owner of token
async function testOwnerEndpoint() {
  try {
    console.log('\n4. Testing /api/v1/owner/:tokenId endpoint...');
    // Using a sample token ID for testing
    const tokenId = '1';
    const response = await axios.get(`${SERVER_URL}/api/v1/owner/${tokenId}`);
    console.log('   ✅ Success:', response.data);
  } catch (error) {
    console.log('   ❌ Error:', error.response ? error.response.data : error.message);
  }
}

// Test minting a token
async function testMintEndpoint() {
  try {
    console.log('\n5. Testing /api/v1/mint endpoint...');
    const mintData = {
      to: '0x0000000000000000000000000000000000000000',
      tokenId: '2'
    };
    const response = await axios.post(`${SERVER_URL}/api/v1/mint`, mintData);
    console.log('   ✅ Success:', response.data);
  } catch (error) {
    console.log('   ❌ Error:', error.response ? error.response.data : error.message);
  }
}

// Test transferring a token
async function testTransferEndpoint() {
  try {
    console.log('\n6. Testing /api/v1/transfer endpoint...');
    const transferData = {
      from: '0x0000000000000000000000000000000000000000',
      to: '0x1111111111111111111111111111111111111111',
      tokenId: '2'
    };
    const response = await axios.post(`${SERVER_URL}/api/v1/transfer`, transferData);
    console.log('   ✅ Success:', response.data);
  } catch (error) {
    console.log('   ❌ Error:', error.response ? error.response.data : error.message);
  }
}

// Test approving a token
async function testApproveEndpoint() {
  try {
    console.log('\n7. Testing /api/v1/approve endpoint...');
    const approveData = {
      to: '0x1111111111111111111111111111111111111111',
      tokenId: '2'
    };
    const response = await axios.post(`${SERVER_URL}/api/v1/approve`, approveData);
    console.log('   ✅ Success:', response.data);
  } catch (error) {
    console.log('   ❌ Error:', error.response ? error.response.data : error.message);
  }
}

// Run all tests
async function runAllTests() {
  await testNameEndpoint();
  await testSymbolEndpoint();
  await testBalanceEndpoint();
  await testOwnerEndpoint();
  await testMintEndpoint();
  await testTransferEndpoint();
  await testApproveEndpoint();
  
  console.log('\n🏁 All tests completed!');
}

// Check if server is running
async function checkServer() {
  try {
    await axios.get(SERVER_URL);
    console.log('✅ Server is running\n');
    return true;
  } catch (error) {
    console.log('❌ Server is not running. Please start the server first.');
    console.log('   Run: npm start or node server/server.js');
    return false;
  }
}

// Main function
async function main() {
  console.log('🔍 Checking if server is running...');
  const serverRunning = await checkServer();
  
  if (serverRunning) {
    await runAllTests();
  }
}

// Run the tests
main();