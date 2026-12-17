const mongoose = require('mongoose');

const serviceSchema = new mongoose.Schema({
  slug: {
    type: String,
    trim: true,
  },
  title: {
    type: String,
    required: true,
    trim: true,
  },
  tagline: {
    type: String,
    trim: true,
  },
  description: {
    type: String,
    required: true,
  },
  icon: {
    type: String,
    required: true,
  },
  features: {
    type: [String],
    required: true,
  },
  techStack: {
    type: [String],
    default: [],
  },
  category: {
    type: String,
    required: true,
    trim: true,
  },
});

module.exports = mongoose.model('Service', serviceSchema);
