const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const Admin = require('../models/Admin');
const asyncHandler = require('../middleware/asyncHandler');

const router = express.Router();

// POST /api/auth/login  (public)
router.post('/login', asyncHandler(async (req, res) => {
  const email = String(req.body.email || '').trim().toLowerCase();
  const password = String(req.body.password || '');
  if (!email || !password) return res.status(400).json({ message: 'Email and password are required' });

  const admin = await Admin.findOne({ email }).select('+password');
  const match = admin && (await bcrypt.compare(password, admin.password));
  // Same message for both cases so attackers can't tell which part was wrong
  if (!match) return res.status(401).json({ message: 'Invalid email or password' });

  const token = jwt.sign({ id: admin._id, role: admin.role }, process.env.JWT_SECRET, { expiresIn: '1d' });
  res.json({ token, admin: { name: admin.name, email: admin.email } });
}));

module.exports = router;
