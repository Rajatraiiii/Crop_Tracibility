const mongoose = require('mongoose');

const cropBatchSchema = new mongoose.Schema({
  cropId: { type: String, required: true, unique: true },
  farmerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  cropType: { type: String, required: true },
  harvestDate: { type: Date, required: true },
  location: { type: String, required: true },
  quantity: { type: Number },
  unit: { type: String, default: 'kg' },
  qrCodeDataUrl: { type: String },
  aiRecommendedPrice: { type: Number },
  blockchainTxHash: { type: String },
  blockchainVerified: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('CropBatch', cropBatchSchema);