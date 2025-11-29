const express = require("express");
const router = express.Router();

const {
  registerFarmer,
  loginFarmer,
} = require("../controllers/farmerController");

const {
  registerBuyer,
  loginBuyer,
} = require("../controllers/userController");

// FARMER ROUTES
router.post("/register/farmer", registerFarmer);
router.post("/login/farmer", loginFarmer);

// BUYER ROUTES
router.post("/register/buyer", registerBuyer);
router.post("/login/buyer", loginBuyer);

module.exports = router;