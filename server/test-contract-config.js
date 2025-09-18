// Simple test script to verify smart contract configuration
const { initializeContract } = require('./config/contract');

console.log('Testing smart contract configuration...');

try {
  const { provider, wallet, contract } = initializeContract();
  
  console.log('✅ Smart contract configuration loaded successfully');
  console.log('📦 Provider initialized');
  console.log('🔑 Wallet address:', wallet.address);
  console.log('📄 Contract address:', contract.target);
  
  console.log('\n🎉 All components initialized correctly!');
} catch (error) {
  console.error('❌ Error initializing smart contract:', error.message);
}