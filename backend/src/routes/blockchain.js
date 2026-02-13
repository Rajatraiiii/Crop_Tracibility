const express = require('express');
const { param } = require('express-validator');
const { verifyOnChain } = require('../services/blockchainService');
const { asyncHandler, AppError } = require('../utils/errors');

const router = express.Router();

router.get('/verify/:cropId', param('cropId').notEmpty(), asyncHandler(async (req, res) => {
  const result = await verifyOnChain(req.params.cropId);
  res.json({ success: true, ...result });
}));

module.exports = router;