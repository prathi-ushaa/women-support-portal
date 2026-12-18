const mongoose = require('mongoose');

const CATEGORIES = ['Rights', 'Scheme', 'Helpline', 'Organization'];
const URL_PATTERN = /^https?:\/\/[^\s/$.?#][^\s]*$/i;
const PHONE_PATTERN = /^[0-9+\-\s()]{3,20}$/;

const resourceSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Title is required'],
    trim: true,
    maxlength: [120, 'Title must be 120 characters or fewer'],
  },
  category: {
    type: String,
    required: [true, 'Category is required'],
    enum: { values: CATEGORIES, message: 'Category must be one of: ' + CATEGORIES.join(', ') },
  },
  description: {
    type: String,
    required: [true, 'Description is required'],
    trim: true,
    minlength: [20, 'Description must be at least 20 characters'],
  },
  contactNumber: {
    type: String,
    trim: true,
    default: '',
    validate: { validator: (v) => !v || PHONE_PATTERN.test(v), message: 'Contact number can only have digits, spaces, + - and brackets' },
  },
  websiteLink: {
    type: String,
    trim: true,
    default: '',
    validate: { validator: (v) => !v || URL_PATTERN.test(v), message: 'Website link must be a valid URL starting with http:// or https://' },
  },
  dateAdded: { type: Date, default: Date.now, immutable: true }, // set automatically
});

const Resource = mongoose.model('Resource', resourceSchema);
Resource.CATEGORIES = CATEGORIES;
module.exports = Resource;
