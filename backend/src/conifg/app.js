const express = require('express');
const cors = require('cors');
const authRoutes = require('../routes/auth');
const cropsRoutes = require('../routes/crops');
const sensorsRoutes = require('../routes/sensors');
const blockchainRoutes = require('../routes/blockchain');
const pricingRoutes = require('../routes/pricing');
const { protect } = require('../middleware/auth');
const CropBatch = require('../models/CropBatch');
const SensorReading = require('../models/SensorReading');
const { verifyOnChain } = require('../services/blockchainService');
const { errorHandler } = require('../utils/errors');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/crops', cropsRoutes);
app.use('/api/sensors', sensorsRoutes);
app.use('/api/blockchain', blockchainRoutes);
app.use('/api/pricing', pricingRoutes);

// Public verification for QR scan (buyer)
app.get('/api/crops/verify/:cropId', async (req, res, next) => {
  try {
    const crop = await CropBatch.findOne({ cropId: req.params.cropId }).populate('farmerId', 'name email phone address');
    if (!crop) return res.status(404).json({ success: false, message: 'Crop not found' });
    const sensorHistory = await SensorReading.find({ cropId: crop.cropId }).sort({ timestamp: 1 }).limit(500);
    const blockchainVerification = await verifyOnChain(crop.cropId);
    return res.json({ success: true, crop, sensorHistory, blockchainVerification });
  } catch (err) {
    next(err);
  }
});

app.use(errorHandler);
module.exports = app;s