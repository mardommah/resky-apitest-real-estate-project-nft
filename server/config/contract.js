require('dotenv').config();
const ethers = require('ethers');
const REAL_ESTATE_ABI = require('./abi');

// Smart Contract Configuration
const SMART_CONTRACT_CONFIG = {
  // RPC URL for Polygon Amoy Testnet
  RPC_URL: process.env.AMOY_RPC_URL || 'https://polygon-amoy.infura.io/v3/YOUR_INFURA_PROJECT_ID',
  
  // Private key of the contract owner (keep this secure)
  PRIVATE_KEY: process.env.CONTRACT_PRIVATE_KEY,
  
  // Smart contract address on Amoy testnet
  CONTRACT_ADDRESS: process.env.CONTRACT_ADDRESS,
  
  // Contract ABI
  CONTRACT_ABI: REAL_ESTATE_ABI
};

// Validate required environment variables
const validateConfig = () => {
  const requiredEnvVars = ['CONTRACT_PRIVATE_KEY', 'CONTRACT_ADDRESS'];
  
  for (const envVar of requiredEnvVars) {
    if (!process.env[envVar]) {
      throw new Error(`Missing required environment variable: ${envVar}`);
    }
  }
  
  if (!process.env.AMOY_RPC_URL && !process.env.INFURA_PROJECT_ID) {
    console.warn('Neither AMOY_RPC_URL nor INFURA_PROJECT_ID is set. Using default RPC URL which may not work.');
  }
};

// Initialize provider and wallet
const initializeContract = () => {
  try {
    validateConfig();
    
    // Create provider
    const provider = new ethers.JsonRpcProvider(SMART_CONTRACT_CONFIG.RPC_URL);
    
    // Create wallet
    const wallet = new ethers.Wallet(SMART_CONTRACT_CONFIG.PRIVATE_KEY, provider);
    
    // Create contract instance
    const contract = new ethers.Contract(
      SMART_CONTRACT_CONFIG.CONTRACT_ADDRESS,
      SMART_CONTRACT_CONFIG.CONTRACT_ABI,
      wallet
    );
    
    return {
      provider,
      wallet,
      contract
    };
  } catch (error) {
    console.error('Error initializing smart contract:', error.message);
    throw error;
  }
};

module.exports = {
  SMART_CONTRACT_CONFIG,
  initializeContract
};