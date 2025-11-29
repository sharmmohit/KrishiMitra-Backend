// controllers/farmerController.js
const asyncHandler = require('express-async-handler');
const Farmer = require('../models/FarmerModel');
const bcrypt = require('bcryptjs');
const generateToken = require('../utils/generateToken');

/**
 * @desc Register a new farmer
 * @route POST /api/register/farmer
 * @access Public
 */
const registerFarmer = asyncHandler(async (req, res) => {
  const { name, email, password, location, contactNumber } = req.body;

  if (!name || !email || !password || !location || !contactNumber) {
    res.status(400);
    throw new Error('Please enter all required fields');
  }

  const farmerExists = await Farmer.findOne({ email });
  if (farmerExists) {
    res.status(400);
    throw new Error('Farmer with this email already exists');
  }

  const contactExists = await Farmer.findOne({ contactNumber });
  if (contactExists) {
    res.status(400);
    throw new Error('A user with this contact number already exists');
  }

  // Hash password
  const hashedPassword = await bcrypt.hash(password, 10);

  const farmer = await Farmer.create({
    name,
    email,
    password: hashedPassword,
    location,
    contactNumber,
  });

  res.status(201).json({
    success: true,
    message: 'Farmer registration successful',
    data: {
      _id: farmer._id,
      name: farmer.name,
      email: farmer.email,
      location: farmer.location,
      contactNumber: farmer.contactNumber,
      role: farmer.role,
    },
    token: generateToken(farmer._id),
  });
});

/**
 * @desc Login Farmer
 * @route POST /api/login/farmer
 * @access Public
 */
const loginFarmer = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    res.status(400);
    throw new Error('Please provide email and password');
  }

  // Must select password manually
  const farmer = await Farmer.findOne({ email }).select('+password');

  if (!farmer) {
    res.status(401);
    throw new Error('Invalid email or password');
  }

  const passwordMatch = await bcrypt.compare(password, farmer.password);

  if (!passwordMatch) {
    res.status(401);
    throw new Error('Invalid email or password');
  }

  res.json({
    success: true,
    message: 'Login successful',
    data: {
      _id: farmer._id,
      name: farmer.name,
      email: farmer.email,
      role: farmer.role,
      location: farmer.location,
      contactNumber: farmer.contactNumber
    },
    token: generateToken(farmer._id),
  });
});

module.exports = {
  registerFarmer,
  loginFarmer,
};
