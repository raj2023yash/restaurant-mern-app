const mongoose = require('mongoose');

const customerSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Customer name is required'],
    trim: true
  },
  mobileNumber: {
    type: String,
    required: [true, 'Mobile number is required'],
    trim: true
  },
  deliveryAddress: {
    type: String,
    required: [true, 'Delivery address is required'],
    trim: true
  },
  totalOrders: {
    type: Number,
    default: 1
  },
  lastOrderDate: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true,
  collection: 'customers' // Matches exact "customers" collection requested
});

module.exports = mongoose.model('Customer', customerSchema);
