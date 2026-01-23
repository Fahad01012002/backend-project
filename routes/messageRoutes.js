const express = require('express');
const router = express.Router();
const { sendMessage, getAdminMessages } = require('../controllers/messageController');
const { protect } = require('../middlewares/authMiddleware');
const admin = require('../middlewares/adminMiddleware');

router.post('/send', protect, sendMessage);
router.get('/all', protect, admin, getAdminMessages);
module.exports = router;