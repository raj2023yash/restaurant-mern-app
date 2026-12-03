const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const User = require('../models/User');
const { isMongoConnected, readLocalData, writeLocalData } = require('../config/db');
const { getJwtSecret } = require('../middleware/authMiddleware');

const signToken = (user) => {
  return jwt.sign(
    { id: user._id, email: user.email, name: user.name, role: user.role || 'customer' },
    getJwtSecret(),
    { expiresIn: '7d' }
  );
};

// POST /api/auth/register
exports.register = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ success: false, message: 'Name, email, and password are required' });
    }
    if (password.length < 6) {
      return res.status(400).json({ success: false, message: 'Password must be at least 6 characters' });
    }

    const normalizedEmail = email.trim().toLowerCase();

    if (isMongoConnected()) {
      const existing = await User.findOne({ email: normalizedEmail });
      if (existing) {
        return res.status(409).json({ success: false, message: 'An account with this email already exists' });
      }
      const user = await User.create({
        name: name.trim(),
        email: normalizedEmail,
        password,
        role: role === 'admin' ? 'admin' : 'customer'
      });
      const token = signToken(user);
      return res.status(201).json({
        success: true,
        message: 'Registration successful',
        token,
        user: { _id: user._id, name: user.name, email: user.email, role: user.role }
      });
    } else {
      const users = readLocalData('users', []);
      if (users.some((u) => u.email === normalizedEmail)) {
        return res.status(409).json({ success: false, message: 'An account with this email already exists' });
      }
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(password, salt);
      const newUser = {
        _id: 'usr_' + Date.now(),
        name: name.trim(),
        email: normalizedEmail,
        password: hashedPassword,
        role: role === 'admin' ? 'admin' : 'customer',
        createdAt: new Date().toISOString()
      };
      users.push(newUser);
      writeLocalData('users', users);
      const token = signToken(newUser);
      return res.status(201).json({
        success: true,
        message: 'Registration successful',
        token,
        user: { _id: newUser._id, name: newUser.name, email: newUser.email, role: newUser.role }
      });
    }
  } catch (error) {
    res.status(500).json({ success: false, message: 'Registration failed', error: error.message });
  }
};

// POST /api/auth/login
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ success: false, message: 'Email and password are required' });
    }

    const normalizedEmail = email.trim().toLowerCase();

    if (isMongoConnected()) {
      const user = await User.findOne({ email: normalizedEmail }).select('+password');
      if (!user || !(await user.comparePassword(password))) {
        return res.status(401).json({ success: false, message: 'Invalid email or password' });
      }
      const token = signToken(user);
      return res.status(200).json({
        success: true,
        message: 'Login successful',
        token,
        user: { _id: user._id, name: user.name, email: user.email, role: user.role }
      });
    } else {
      const users = readLocalData('users', []);
      const user = users.find((u) => u.email === normalizedEmail);
      if (!user || !(await bcrypt.compare(password, user.password))) {
        return res.status(401).json({ success: false, message: 'Invalid email or password' });
      }
      const token = signToken(user);
      return res.status(200).json({
        success: true,
        message: 'Login successful',
        token,
        user: { _id: user._id, name: user.name, email: user.email, role: user.role }
      });
    }
  } catch (error) {
    res.status(500).json({ success: false, message: 'Login failed', error: error.message });
  }
};

// GET /api/auth/me
exports.getMe = async (req, res) => {
  res.status(200).json({ success: true, user: req.user });
};
