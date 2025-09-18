const express = require('express');
const {
  getPropertyDetails,
  addProperty,
  getName,
  getSymbol,
  getBalance,
  getOwnerOf,
  mintToken,
  transferToken,
  approveToken
} = require('../controllers/smartContractController');

const router = express.Router();

// Property routes
router.route('/property/:id').get(async (req, res) => {
  try {
    const property = await getPropertyDetails(req.params.id);
    res.status(200).json({
      success: true,
      property
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

router.route('/property').post(async (req, res) => {
  try {
    const receipt = await addProperty(req.body);
    res.status(200).json({
      success: true,
      receipt
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// Token routes
router.route('/name').get(async (req, res) => {
  try {
    const name = await getName();
    res.status(200).json({
      success: true,
      name
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

router.route('/symbol').get(async (req, res) => {
  try {
    const symbol = await getSymbol();
    res.status(200).json({
      success: true,
      symbol
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

router.route('/balance/:address').get(async (req, res) => {
  try {
    const balance = await getBalance(req.params.address);
    res.status(200).json({
      success: true,
      balance
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

router.route('/owner/:tokenId').get(async (req, res) => {
  try {
    const owner = await getOwnerOf(req.params.tokenId);
    res.status(200).json({
      success: true,
      owner
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

router.route('/mint').post(async (req, res) => {
  try {
    const { to, tokenId } = req.body;
    const receipt = await mintToken(to, tokenId);
    res.status(200).json({
      success: true,
      receipt
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

router.route('/transfer').post(async (req, res) => {
  try {
    const { from, to, tokenId } = req.body;
    const receipt = await transferToken(from, to, tokenId);
    res.status(200).json({
      success: true,
      receipt
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

router.route('/approve').post(async (req, res) => {
  try {
    const { to, tokenId } = req.body;
    const receipt = await approveToken(to, tokenId);
    res.status(200).json({
      success: true,
      receipt
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

module.exports = router;