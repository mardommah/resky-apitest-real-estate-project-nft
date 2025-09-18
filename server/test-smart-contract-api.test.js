const express = require('express');
const request = require('supertest');
const app = require('./app');

// Test script for smart contract API endpoints
describe('Smart Contract API Tests', () => {
  // Test getting contract name
  it('should get contract name', async () => {
    const response = await request(app)
      .get('/api/v1/name')
      .expect(200);
    
    expect(response.body.success).toBe(true);
    expect(response.body.name).toBeDefined();
  });

  // Test getting contract symbol
  it('should get contract symbol', async () => {
    const response = await request(app)
      .get('/api/v1/symbol')
      .expect(200);
    
    expect(response.body.success).toBe(true);
    expect(response.body.symbol).toBeDefined();
  });

  // Test getting balance with a valid address
  it('should get balance for an address', async () => {
    // Using a sample address for testing
    const testAddress = '0x0000000000000000000000000000000000000000';
    const response = await request(app)
      .get(`/api/v1/balance/${testAddress}`)
      .expect(200);
    
    expect(response.body.success).toBe(true);
    expect(response.body.balance).toBeDefined();
  });

  // Test getting owner of a token
  it('should get owner of a token', async () => {
    // Using a sample token ID for testing
    const tokenId = '1';
    const response = await request(app)
      .get(`/api/v1/owner/${tokenId}`)
      .expect(200);
    
    expect(response.body.success).toBe(true);
    expect(response.body.owner).toBeDefined();
  });

  // Test minting a token
  it('should mint a token', async () => {
    const mintData = {
      to: '0x0000000000000000000000000000000000000000',
      tokenId: '2'
    };
    
    const response = await request(app)
      .post('/api/v1/mint')
      .send(mintData)
      .expect(200);
    
    expect(response.body.success).toBe(true);
    expect(response.body.receipt).toBeDefined();
  });

  // Test transferring a token
  it('should transfer a token', async () => {
    const transferData = {
      from: '0x0000000000000000000000000000000000000000',
      to: '0x1111111111111111111111111111111111111111',
      tokenId: '2'
    };
    
    const response = await request(app)
      .post('/api/v1/transfer')
      .send(transferData)
      .expect(200);
    
    expect(response.body.success).toBe(true);
    expect(response.body.receipt).toBeDefined();
  });

  // Test approving a token
  it('should approve a token', async () => {
    const approveData = {
      to: '0x1111111111111111111111111111111111111111',
      tokenId: '2'
    };
    
    const response = await request(app)
      .post('/api/v1/approve')
      .send(approveData)
      .expect(200);
    
    expect(response.body.success).toBe(true);
    expect(response.body.receipt).toBeDefined();
  });
});