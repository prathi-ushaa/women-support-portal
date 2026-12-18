const express = require('express');
const mongoose = require('mongoose');
const Resource = require('../models/Resource');
const protect = require('../middleware/auth');
const asyncHandler = require('../middleware/asyncHandler');

const router = express.Router();
const escapeRegex = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
// Only these fields can be set by a client
const pickFields = ({ title, category, description, contactNumber, websiteLink }) =>
  ({ title, category, description, contactNumber, websiteLink });

function checkId(req, res, next) {
  if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: 'Invalid resource id' });
  next();
}

// GET /api/resources?category=Helpline&search=women   (public)
router.get('/', asyncHandler(async (req, res) => {
  const { category, search } = req.query;
  const filter = {};
  if (category) {
    if (!Resource.CATEGORIES.includes(category)) return res.status(400).json({ message: 'Unknown category' });
    filter.category = category;
  }
  if (search && String(search).trim()) filter.title = new RegExp(escapeRegex(String(search).trim()), 'i');
  res.json(await Resource.find(filter).sort({ dateAdded: -1 }));
}));

// GET /api/resources/:id   (public)
router.get('/:id', checkId, asyncHandler(async (req, res) => {
  const resource = await Resource.findById(req.params.id);
  if (!resource) return res.status(404).json({ message: 'Resource not found' });
  res.json(resource);
}));

// POST /api/resources   (admin only)
router.post('/', protect, asyncHandler(async (req, res) => {
  const resource = await Resource.create(pickFields(req.body));
  res.status(201).json(resource);
}));

// PUT /api/resources/:id   (admin only)
router.put('/:id', protect, checkId, asyncHandler(async (req, res) => {
  const resource = await Resource.findById(req.params.id);
  if (!resource) return res.status(404).json({ message: 'Resource not found' });
  resource.set(pickFields(req.body));
  await resource.save(); // runs every schema validator
  res.json(resource);
}));

// DELETE /api/resources/:id   (admin only)
router.delete('/:id', protect, checkId, asyncHandler(async (req, res) => {
  const resource = await Resource.findByIdAndDelete(req.params.id);
  if (!resource) return res.status(404).json({ message: 'Resource not found' });
  res.json({ message: 'Resource deleted' });
}));

module.exports = router;
