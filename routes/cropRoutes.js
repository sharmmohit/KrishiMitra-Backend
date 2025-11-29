// backend/routes/cropRoutes.js
const express = require('express');
const router = express.Router();
const multer = require('multer');
const Crop = require('../models/Crop');
const fs = require('fs');
const path = require('path');

// Configure Multer storage (memory storage to store buffer directly)
const storage = multer.memoryStorage();
const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10 MB max
  fileFilter: (req, file, cb) => {
    const allowedTypes = ['image/jpeg', 'image/png', 'image/jpg'];
    if (!allowedTypes.includes(file.mimetype)) {
      return cb(new Error('Only JPEG, JPG, PNG images are allowed'));
    }
    cb(null, true);
  }
});

// ===================== Upload Crop =====================
router.post('/upload', upload.single('CropImage'), async (req, res) => {
  try {
    const { cropName, quantity, unit, address, email, quality, priceRange } = req.body;

    if (!cropName || !quantity || !unit || !address || !email || !quality || !priceRange) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const newCrop = new Crop({
      cropName,
      quantity,
      unit,
      address,
      email,
      qualityRating: quality,
      priceRange,
      imageData: req.file ? req.file.buffer : undefined,
    });

    await newCrop.save();

    res.status(201).json({ message: 'Crop uploaded successfully', crop: newCrop });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Failed to upload crop', error: error.message });
  }
});

// ===================== Get Farmer Listings =====================
router.get('/farmer/:email/listings', async (req, res) => {
  try {
    const { email } = req.params;
    const crops = await Crop.find({ email }).sort({ listedOn: -1 });
    res.json(crops);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Failed to fetch listings' });
  }
});

// ===================== Delete Crop =====================
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const crop = await Crop.findByIdAndDelete(id);
    if (!crop) return res.status(404).json({ message: 'Crop not found' });
    res.json({ message: 'Crop deleted successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Failed to delete crop' });
  }
});

// ===================== Mark Crop as Sold =====================
router.patch('/:id/status', async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!['active', 'sold'].includes(status)) {
      return res.status(400).json({ message: 'Invalid status' });
    }

    const crop = await Crop.findByIdAndUpdate(id, { status }, { new: true });
    if (!crop) return res.status(404).json({ message: 'Crop not found' });

    res.json({ message: `Crop marked as ${status}`, crop });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Failed to update crop status' });
  }
});

module.exports = router;
