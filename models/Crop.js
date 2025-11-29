// backend/models/Crop.js
const mongoose = require('mongoose');

const cropSchema = new mongoose.Schema({
  cropName: {
    type: String,
    required: true,
    trim: true
  },
  quantity: {
    type: Number,
    required: true
  },
  unit: {
    type: String,
    default: 'kg',
    enum: ['kg', 'quintal', 'ton']
  },
  address: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true
  },
  qualityRating: {
    type: String,
    required: true
  },
  priceRange: {
    type: String,
    required: true
  },
  status: {
    type: String,
    default: 'active',
    enum: ['active', 'sold']
  },
  listedOn: {
    type: Date,
    default: Date.now
  },
  analysisDate: {
    type: Date,
    default: Date.now
  },
  imageData: {
    type: Buffer // storing image as binary
  }
});

// Optional: Create virtual for frontend to get Base64 image
cropSchema.virtual('imageBase64').get(function () {
  if (this.imageData) {
    return `data:image/jpeg;base64,${this.imageData.toString('base64')}`;
  }
  return null;
});

module.exports = mongoose.model('Crop', cropSchema);
