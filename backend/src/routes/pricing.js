const express = require('express');
const { body, validationResult } = require('express-validator');
const { fetchAIPrice } = require('../services/aiPricingService');
const { asyncHandler, AppError } = require('../utils/errors');

const router = express.Router();

router.post(
  '/predict',
  [
    body('cropType').trim().notEmpty(),
    body('temperature').isFloat(),
    body('humidity').isFloat(),
    body('moisture').isFloat(),
  ],
  asyncHandler(async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) throw new AppError(errors.array()[0].msg, 400);
    const price = await fetchAIPrice(
      req.body.cropType,
      req.body.temperature,
      req.body.humidity,
      req.body.moisture
    );
    res.json({ success: true, price });
  })
);

module.exports = router;