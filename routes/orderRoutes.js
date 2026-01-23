const express = require('express');
const router = express.Router();
const { createOrder, getMyOrders } = require('../controllers/orderController');
const { protect } = require('../middlewares/authMiddleware');

router.post('/checkout', protect, createOrder);
router.get('/my-orders', protect, getMyOrders);
module.exports = router;