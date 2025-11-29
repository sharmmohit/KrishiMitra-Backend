const Buyer = require("../models/BuyerModel");
const bcrypt = require("bcryptjs");
const generateToken = require("../utils/generateToken");

// REGISTER BUYER
const registerBuyer = async (req, res) => {
  try {
    const { name, email, password, address, contactNumber } = req.body;

    const exists = await Buyer.findOne({ email });
    if (exists) {
      return res.status(400).json({ message: "Buyer already exists" });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPass = await bcrypt.hash(password, salt);

    const buyer = await Buyer.create({
      name,
      email,
      password: hashedPass,
      address,
      contactNumber,
      role: "buyer",
    });

    res.status(201).json({
      message: "Buyer registered successfully",
      buyer,
    });
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

// LOGIN BUYER
const loginBuyer = async (req, res) => {
  try {
    const { email, password } = req.body;

    const buyer = await Buyer.findOne({ email });
    if (!buyer) {
      return res.status(400).json({ message: "Buyer not found" });
    }

    const isMatch = await bcrypt.compare(password, buyer.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid password" });
    }

    const token = generateToken(buyer._id);

    res.status(200).json({
      message: "Login successful",
      token,
      buyer,
    });
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

module.exports = { registerBuyer, loginBuyer };
