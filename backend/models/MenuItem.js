const mongoose = require('mongoose');

const menuItemSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Food name is required'],
    trim: true
  },
  description: {
    type: String,
    required: [true, 'Food description is required'],
    trim: true
  },
  price: {
    type: Number,
    required: [true, 'Price is required'],
    min: [0, 'Price must be positive']
  },
  image: {
    type: String,
    required: [true, 'Food image is required']
  },
  category: {
    type: String,
    default: 'Chef Special'
  },
  isAvailable: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true,
  collection: 'menu' // Matches exact "menu" collection requested in Minor Project
});

module.exports = mongoose.model('MenuItem', menuItemSchema);
