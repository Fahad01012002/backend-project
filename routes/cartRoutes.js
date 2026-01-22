const express = require('express');
const router = express.Router();
// Eikhane getUserCart thakbe oboshoy
const { addToCart, getAllCarts, getUserCart } = require('../controllers/cartController');
const { protect } = require('../middlewares/authMiddleware');
const admin = require('../middlewares/adminMiddleware');

// User nijer cart dekhbe
router.get('/my-cart', protect, getUserCart);

// Baki routes...
router.post('/add', protect, addToCart);
router.get('/all-user-carts', protect, admin, getAllCarts);

module.exports = router;