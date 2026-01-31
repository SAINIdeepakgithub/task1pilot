// backend/routes/authRoutes.js
const express = require('express');
const router = express.Router();
const { registerUser, loginUser, getMe } = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware'); // <-- THIS LINE IS THE FIX

// Define the public routes
router.post('/register', registerUser);
router.post('/login', loginUser);

// Define the private route
router.get('/me', protect, getMe);

module.exports = router;
