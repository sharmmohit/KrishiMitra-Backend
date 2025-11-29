// backend/controllers/cropController.js
const Crop = require('../models/Crop');
const fs = require('fs');
const path = require('path');

// Upload a crop
const uploadCrop = async (req, res) => {
  try {
    const { cropName, quantity, unit, address, email, quality, priceRange } = req.body;

    if (!cropName || !quantity || !address || !email || !quality || !priceRange) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    let imageData = null;
    if (req.file) {
      imageData = fs.readFileSync(path.join(req.file.path));
    }

    const newCrop = new Crop({
      cropName,
      quantity,
      unit,
      address,
      email,
      qualityRating: quality,
      priceRange,
      status: 'active',
      listedOn: new Date(),
      analysisDate: new Date(),
      imageData
    });

    const savedCrop = await newCrop.save();

    // Delete the uploaded file from tmp folder
    if (req.file) {
      fs.unlinkSync(req.file.path);
    }

    res.status(201).json({ message: 'Crop uploaded successfully', crop: savedCrop });
  } catch (error) {
    console.error('Upload Crop Error:', error);
    res.status(500).json({ message: 'Server Error: Failed to upload crop' });
  }
};

// Get all crops of a farmer
const getFarmerCrops = async (req, res) => {
  try {
    const { email } = req.params;

    if (!email) {
      return res.status(400).json({ message: 'Farmer email is required' });
    }

    const crops = await Crop.find({ email }).sort({ listedOn: -1 });

    res.status(200).json(crops);
  } catch (error) {
    console.error('Get Farmer Crops Error:', error);
    res.status(500).json({ message: 'Server Error: Failed to fetch crops' });
  }
};

// Delete a crop
const deleteCrop = async (req, res) => {
  try {
    const { id } = req.params;

    const crop = await Crop.findById(id);
    if (!crop) return res.status(404).json({ message: 'Crop not found' });

    await Crop.findByIdAndDelete(id);

    res.status(200).json({ message: 'Crop deleted successfully' });
  } catch (error) {
    console.error('Delete Crop Error:', error);
    res.status(500).json({ message: 'Server Error: Failed to delete crop' });
  }
};

// Mark crop as sold
const markAsSold = async (req, res) => {
  try {
    const { id } = req.params;

    const crop = await Crop.findById(id);
    if (!crop) return res.status(404).json({ message: 'Crop not found' });

    crop.status = 'sold';
    await crop.save();

    res.status(200).json({ message: 'Crop marked as sold' });
  } catch (error) {
    console.error('Mark as Sold Error:', error);
    res.status(500).json({ message: 'Server Error: Failed to update crop status' });
  }
};

module.exports = { uploadCrop, getFarmerCrops, deleteCrop, markAsSold };
