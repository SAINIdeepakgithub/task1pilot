// backend/middleware/authMiddleware.js
const jwt = require('jsonwebtoken');
const User = require('../models/User.js');

const protect = async (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    try {
      token = req.headers.authorization.split(' ')[1];

      // --- ADD THIS CHECK ---
      if (!token) {
        return res.status(401).json({ message: 'Not authorized, token missing from Bearer header' });
      }
      // --- END OF CHECK ---

      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      req.user = await User.findById(decoded.id).select('-password');

      next();
    } catch (error) {
      console.error(error);
      // Send a more specific error if it's a JWT error
      if (error.name === 'JsonWebTokenError') {
          return res.status(401).json({ message: 'Not authorized, token is malformed or invalid' });
      }
      return res.status(401).json({ message: 'Not authorized, token failed' });
    }
  } else {
    return res.status(401).json({ message: 'Not authorized, no token provided' });
  }
};

module.exports = { protect };