const express = require('express');
const { v4: uuidv4 } = require('uuid');
const { body, validationResult, param } = require('express-validator');
const CropBatch = require('../models/CropBatch');
const SensorReading = require('../models/SensorReading');
const { protect, restrictTo } = require('../middleware/auth');
const { restrictTo: roleCheck } = require('../middleware/roleCheck');
const { generateQR } = require('../services/qrService');
const { fetchAIPrice } = require('../services/aiPricingService');
const { recordOnChain, verifyOnChain } = require('../services/blockchainService');
const { asyncHandler, AppError } = require('../utils/errors');
const crypto = require('crypto');

const router = express.Router();
router.use(protect);

const hashCropData = (obj) => crypto.createHash('sha256').update(JSON.stringify(obj)).digest('hex');

// Farmer: register crop batch
router.post(
  '/',
  roleCheck('farmer', 'admin'),
  [
    body('cropType').trim().notEmpty(),
    body('harvestDate').isISO8601(),
    body('location').trim().notEmpty(),
    body('quantity').optional().isFloat({ min: 0 }),
    body('unit').optional().isString(),
  ],
  asyncHandler(async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) throw new AppError(errors.array()[0].msg, 400);
    const cropId = `CROP-${uuidv4().slice(0, 8).toUpperCase()}`;
    const { cropType, harvestDate, location, quantity, unit } = req.body;
    const qrCodeDataUrl = await generateQR(cropId);
    const cropData = { cropId, cropType, harvestDate, location, farmerId: req.user._id };
    const dataHash = '0x' + hashCropData(cropData);
    const blockchainResult = await recordOnChain(cropId, dataHash);
    const aiPrice = await fetchAIPrice(cropType, 25, 60, 40);
    const batch = await CropBatch.create({
      cropId,
      farmerId: req.user._id,
      cropType,
      harvestDate,
      location,
      quantity: quantity || 0,
      unit: unit || 'kg',
      qrCodeDataUrl,
      aiRecommendedPrice: aiPrice,
      blockchainTxHash: blockchainResult.txHash,
      blockchainVerified: blockchainResult.success,
    });
    res.status(201).json({ success: true, crop: batch });
  })
);

// List farmer's crops
router.get('/', roleCheck('farmer', 'admin'), asyncHandler(async (req, res) => {
  const crops = await CropBatch.find({ farmerId: req.user._id }).sort({ createdAt: -1 });
  res.json({ success: true, crops });
}));

// Get single crop (farmer or buyer)
router.get('/:cropId', param('cropId').notEmpty(), asyncHandler(async (req, res) => {
  const crop = await CropBatch.findOne({ cropId: req.params.cropId }).populate('farmerId', 'name email phone address');
  if (!crop) throw new AppError('Crop batch not found', 404);
  if (crop.farmerId._id.toString() !== req.user._id.toString() && !['buyer', 'admin'].includes(req.user.role)) {
    throw new AppError('Forbidden', 403);
  }
  const sensorHistory = await SensorReading.find({ cropId: crop.cropId }).sort({ timestamp: 1 }).limit(500);
  const chainVerification = await verifyOnChain(crop.cropId);
  res.json({
    success: true,
    crop,
    sensorHistory,
    blockchainVerification: chainVerification,
  });
}));

// Public verification by cropId (for QR scan - no auth required for GET /verify/:cropId in separate route)
module.exports = router;