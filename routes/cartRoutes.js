const express = require('express');
const router = express.Router();
// routes/cartRoutes.js
const { 
    addToCart, 
    getUserCart, 
    removeFromCart, 
    decrementQuantity,
    getAllCarts // Eta nishchit koro eikhane ache
} = require('../controllers/cartController');

const { protect } = require('../middlewares/authMiddleware');
const admin = require('../middlewares/adminMiddleware');

// User nijer cart dekhbe
router.get('/my-cart', protect, getUserCart);

// Baki routes...
router.post('/decrement', protect, decrementQuantity);
router.post('/remove', protect, removeFromCart);
router.post('/add', protect, addToCart);
router.get('/all-user-carts', protect, admin, getAllCarts);

module.exports = router;