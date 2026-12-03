const jwt = require('jsonwebtoken');

const getJwtSecret = () => process.env.JWT_SECRET || 'whats_fare_fair_dev_jwt_secret_2026';

const protect = (req, res, next) => {
  const authHeader = req.headers.authorization || '';
  if (!authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ success: false, message: 'Not authorized: missing Bearer token' });
  }

  const token = authHeader.split(' ')[1];
  try {
    const decoded = jwt.verify(token, getJwtSecret());
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(401).json({ success: false, message: 'Not authorized: invalid or expired token' });
  }
};

module.exports = { protect, getJwtSecret };
