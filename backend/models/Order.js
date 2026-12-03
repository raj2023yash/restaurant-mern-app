const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  customerName: {
    type: String,
    required: [true, 'Customer name is required'],
    trim: true
  },
  mobileNumber: {
    type: String,
    required: [true, 'Mobile number is required'],
    trim: true
  },
  foodItem: {
    type: String,
    required: [true, 'Food item name is required'],
    trim: true
  },
  price: {
    type: Number,
    required: [true, 'Price per item is required'],
    min: 0
  },
  quantity: {
    type: Number,
    required: [true, 'Quantity is required'],
    min: [1, 'Quantity must be at least 1'],
    default: 1
  },
  totalAmount: {
    type: Number,
    required: [true, 'Total amount is required']
  },
  deliveryAddress: {
    type: String,
    required: [true, 'Delivery address is required'],
    trim: true
  },
  status: {
    type: String,
    enum: ['Pending', 'Confirmed', 'Preparing', 'Out for Delivery', 'Delivered', 'Cancelled'],
    default: 'Confirmed'
  },
  orderDate: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true,
  collection: 'orders' // Matches exact "orders" collection requested
});

// Calculate totalAmount before validation if not explicitly supplied
orderSchema.pre('validate', function(next) {
  if (this.price != null && this.quantity != null) {
    this.totalAmount = parseFloat((this.price * this.quantity).toFixed(2));
  }
  next();
});

module.exports = mongoose.model('Order', orderSchema);
