const mongoose = require('mongoose');

const adminSchema = new mongoose.Schema({
  name: { type: String, required: [true, 'Name is required'], trim: true },
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    lowercase: true,
    trim: true,
    match: [/^\S+@\S+\.\S+$/, 'Enter a valid email address'],
  },
  // select:false keeps the hash out of normal queries
  password: { type: String, required: [true, 'Password is required'], minlength: 6, select: false },
  role: { type: String, default: 'admin', enum: ['admin'] },
});

module.exports = mongoose.model('Admin', adminSchema);
