// models/FarmerModel.js
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const farmerSchema = mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true, select: false },
    location: { type: String, required: true },
    contactNumber: { type: String, required: true, unique: true },
    role: { type: String, default: 'farmer', immutable: true },
  },
  { timestamps: true }
);

// Compare password manually
farmerSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model('Farmer', farmerSchema);
