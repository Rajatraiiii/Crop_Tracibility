const express = require('express');
const { body, validationResult } = require('express-validator');
const SensorReading = require('../models/SensorReading');
const CropBatch = require('../models/CropBatch');
const { asyncHandler, AppError } = require('../utils/errors');

const router = express.Router();

// IoT or simulator: POST sensor data (optional API key or no auth for demo)
router.post(
  '/',
  [
    body('cropId').trim().notEmpty(),
    body('temperature').isFloat(),
    body('humidity').isFloat(),
    body('moisture').isFloat(),
    body('source').optional().isIn(['esp32', 'simulator']),
  ],
  asyncHandler(async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) throw new AppError(errors.array()[0].msg, 400);
    const { cropId, temperature, humidity, moisture, source } = req.body;
    const exists = await CropBatch.findOne({ cropId });
    if (!exists) throw new AppError('Crop batch not found', 404);
    const reading = await SensorReading.create({
      cropId,
      temperature,
      humidity,
      moisture,
      source: source || 'simulator',
    });
    res.status(201).json({ success: true, reading });
  })
);

module.exports = router;