const { ethers } = require('ethers');
const { initializeContract } = require('../config/contract');

// Initialize contract connection
let contractInstance;

try {
  const { contract } = initializeContract();
  contractInstance = contract;
  console.log('Smart contract initialized successfully');
} catch (error) {
  console.error('Failed to initialize smart contract:', error.message);
}

// Example function to interact with the smart contract
const getPropertyDetails = async (propertyId) => {
  try {
    if (!contractInstance) {
      throw new Error('Smart contract not initialized');
    }
    
    // Example function call to the smart contract
    // Replace with actual contract function
    const property = await contractInstance.getProperty(propertyId);
    return property;
  } catch (error) {
    console.error('Error getting property details:', error.message);
    throw error;
  }
};

// Example function to add a new property
const addProperty = async (propertyData) => {
  try {
    if (!contractInstance) {
      throw new Error('Smart contract not initialized');
    }
    
    // Example function call to the smart contract
    // Replace with actual contract function
    const transaction = await contractInstance.addProperty(
      propertyData.name,
      propertyData.price,
      propertyData.owner
    );
    
    // Wait for transaction to be mined
    const receipt = await transaction.wait();
    return receipt;
  } catch (error) {
    console.error('Error adding property:', error.message);
    throw error;
  }
};

const getName = async () => {
    try {
        if (!contractInstance) {
            throw new Error('Smart contract not initialized');
        }
        const name = await contractInstance.name();
        return name;
    } catch (error) {
        console.error('Error getting contract name:', error.message);
        throw error;
    }
}

const getSymbol = async () => {
    try {
        if (!contractInstance) {
            throw new Error('Smart contract not initialized');
        }
        const symbol = await contractInstance.symbol();
        return symbol;
    } catch (error) {
        console.error('Error getting contract symbol:', error.message);
        throw error;
    }
}

const getBalance = async (address) => {
    try {
        if (!contractInstance) {
            throw new Error('Smart contract not initialized');
        }
        const balance = await contractInstance.balanceOf(address);
        return balance;
    } catch (error) {
        console.error('Error getting balance:', error.message);
        throw error;
    }
}

const getOwnerOf = async (tokenId) => {
    try {
        if (!contractInstance) {
            throw new Error('Smart contract not initialized');
        }
        const owner = await contractInstance.ownerOf(tokenId);
        return owner;
    } catch (error) {
        console.error('Error getting owner of token:', error.message);
        throw error;
    }
}


const mintToken = async (to, tokenId) => {
    try {
        if (!contractInstance) {
            throw new Error('Smart contract not initialized');
        }
        const transaction = await contractInstance.mint(to, tokenId);
        const receipt = await transaction.wait();
        return receipt;
    } catch (error) {
        console.error('Error minting token:', error.message);
        throw error;
    }
}

const transferToken = async (from, to, tokenId) => {
    try {
        if (!contractInstance) {
            throw new Error('Smart contract not initialized');
        }
        const transaction = await contractInstance.transferFrom(from, to, tokenId);
        const receipt = await transaction.wait();
        return receipt;
    } catch (error) {
        console.error('Error transferring token:', error.message);
        throw error;
    }
}

const approveToken = async (to, tokenId) => {
    try {
        if (!contractInstance) {
            throw new Error('Smart contract not initialized');
        }
        const transaction = await contractInstance.approve(to, tokenId);
        const receipt = await transaction.wait();
        return receipt;
    } catch (error) {
        console.error('Error approving token:', error.message);
        throw error;
    }
}

module.exports = {
  getPropertyDetails,
  addProperty,
  getName,
  getSymbol,
  getBalance,
  getOwnerOf,
  mintToken,
  transferToken,
  approveToken
};

