const express = require('express');
const router = express.Router();
const { loginUser, googleLoginUser, getMe } = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');

router.post('/login', loginUser);
router.post('/google', googleLoginUser);
router.get('/me', protect, getMe);

module.exports = router;
