const express = require('express');
const router = express.Router();
const { registerFarmer, loginFarmer } = require('../controllers/farmerController');

router.post('/register/farmer', registerFarmer);
router.post('/login/farmer', loginFarmer);

module.exports = router;
