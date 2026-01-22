const express = require('express');
const router = express.Router();
const { addProduct, getProducts, updateProduct, deleteProduct } = require('../controllers/productController');
const { protect } = require('../middlewares/authMiddleware');
const admin = require('../middlewares/adminMiddleware');

// Public route: Je keu product dekhbe
router.get('/', getProducts);

// Protected Admin routes: Shudhu Admin product add, edit, delete korte parbe
router.post('/add', protect, admin, addProduct);
router.put('/update/:id', protect, admin, updateProduct);
router.delete('/delete/:id', protect, admin, deleteProduct);

module.exports = router;