const Order = require('../models/Order');
const Customer = require('../models/Customer');
const MenuItem = require('../models/MenuItem');
const { isMongoConnected, readLocalData, writeLocalData } = require('../config/db');
const { initialOrders, initialCustomers, initialMenuItems } = require('../seed/seedData');

// GET /api/orders - Fetch all orders
exports.getOrders = async (req, res) => {
  try {
    if (isMongoConnected()) {
      const orders = await Order.find().sort({ createdAt: -1 });
      return res.status(200).json({ success: true, count: orders.length, data: orders });
    } else {
      const orders = readLocalData('orders', initialOrders);
      return res.status(200).json({ success: true, count: orders.length, data: orders });
    }
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error fetching orders', error: error.message });
  }
};

// GET /api/orders/:id - Fetch single order
exports.getOrderById = async (req, res) => {
  try {
    const { id } = req.params;
    if (isMongoConnected()) {
      const order = await Order.findById(id);
      if (!order) return res.status(404).json({ success: false, message: 'Order not found' });
      return res.status(200).json({ success: true, data: order });
    } else {
      const orders = readLocalData('orders', initialOrders);
      const order = orders.find(o => o._id === id || o.id === id);
      if (!order) return res.status(404).json({ success: false, message: 'Order not found' });
      return res.status(200).json({ success: true, data: order });
    }
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error fetching order', error: error.message });
  }
};

// POST /api/orders - Place a new customer order
exports.createOrder = async (req, res) => {
  try {
    const { customerName, mobileNumber, foodItem, quantity, deliveryAddress, price: userPrice } = req.body;

    // Validation
    if (!customerName || !mobileNumber || !foodItem || !quantity || !deliveryAddress) {
      return res.status(400).json({
        success: false,
        message: 'All fields are required: Customer Name, Mobile Number, Food Item, Quantity, and Delivery Address'
      });
    }

    const qty = parseInt(quantity, 10);
    if (isNaN(qty) || qty <= 0) {
      return res.status(400).json({ success: false, message: 'Quantity must be a positive number' });
    }

    // Determine price
    let itemPrice = userPrice ? parseFloat(userPrice) : null;
    if (itemPrice == null || isNaN(itemPrice)) {
      if (isMongoConnected()) {
        const item = await MenuItem.findOne({ name: foodItem });
        itemPrice = item ? item.price : 10.00;
      } else {
        const items = readLocalData('menu', initialMenuItems);
        const item = items.find(i => i.name.toLowerCase() === foodItem.toLowerCase());
        itemPrice = item ? item.price : 10.00;
      }
    }

    // Calculate Total Amount = Price * Quantity
    const totalAmount = parseFloat((itemPrice * qty).toFixed(2));

    let savedOrder;

    if (isMongoConnected()) {
      savedOrder = await Order.create({
        customerName: customerName.trim(),
        mobileNumber: mobileNumber.trim(),
        foodItem: foodItem.trim(),
        price: itemPrice,
        quantity: qty,
        totalAmount,
        deliveryAddress: deliveryAddress.trim(),
        status: 'Confirmed'
      });

      // Update or create customer record in customers collection
      const existingCustomer = await Customer.findOne({ mobileNumber: mobileNumber.trim() });
      if (existingCustomer) {
        existingCustomer.totalOrders += 1;
        existingCustomer.deliveryAddress = deliveryAddress.trim();
        existingCustomer.lastOrderDate = new Date();
        await existingCustomer.save();
      } else {
        await Customer.create({
          name: customerName.trim(),
          mobileNumber: mobileNumber.trim(),
          deliveryAddress: deliveryAddress.trim(),
          totalOrders: 1
        });
      }
    } else {
      const orders = readLocalData('orders', initialOrders);
      savedOrder = {
        _id: 'ord_' + Date.now(),
        customerName: customerName.trim(),
        mobileNumber: mobileNumber.trim(),
        foodItem: foodItem.trim(),
        price: itemPrice,
        quantity: qty,
        totalAmount,
        deliveryAddress: deliveryAddress.trim(),
        status: 'Confirmed',
        createdAt: new Date().toISOString()
      };
      orders.unshift(savedOrder);
      writeLocalData('orders', orders);

      // Customer update
      const customers = readLocalData('customers', initialCustomers);
      const custIndex = customers.findIndex(c => c.mobileNumber === mobileNumber.trim());
      if (custIndex !== -1) {
        customers[custIndex].totalOrders = (customers[custIndex].totalOrders || 1) + 1;
        customers[custIndex].deliveryAddress = deliveryAddress.trim();
        customers[custIndex].lastOrderDate = new Date().toISOString();
      } else {
        customers.unshift({
          _id: 'cust_' + Date.now(),
          name: customerName.trim(),
          mobileNumber: mobileNumber.trim(),
          deliveryAddress: deliveryAddress.trim(),
          totalOrders: 1,
          createdAt: new Date().toISOString()
        });
      }
      writeLocalData('customers', customers);
    }

    return res.status(201).json({
      success: true,
      message: 'Order placed successfully! Total Amount = $' + totalAmount,
      data: savedOrder
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error creating order', error: error.message });
  }
};

// PUT /api/orders/:id/status - Update order status (Pending -> Confirmed -> Preparing -> Out for Delivery -> Delivered)
exports.updateOrderStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    const validStatuses = ['Pending', 'Confirmed', 'Preparing', 'Out for Delivery', 'Delivered', 'Cancelled'];

    if (!validStatuses.includes(status)) {
      return res.status(400).json({ success: false, message: 'Invalid order status' });
    }

    if (isMongoConnected()) {
      const updated = await Order.findByIdAndUpdate(id, { status }, { new: true });
      if (!updated) return res.status(404).json({ success: false, message: 'Order not found' });
      return res.status(200).json({ success: true, message: `Status updated to ${status}`, data: updated });
    } else {
      let orders = readLocalData('orders', initialOrders);
      const index = orders.findIndex(o => o._id === id || o.id === id);
      if (index === -1) return res.status(404).json({ success: false, message: 'Order not found' });
      orders[index].status = status;
      orders[index].updatedAt = new Date().toISOString();
      writeLocalData('orders', orders);
      return res.status(200).json({ success: true, message: `Status updated to ${status}`, data: orders[index] });
    }
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error updating order status', error: error.message });
  }
};

// DELETE /api/orders/:id - Cancel or delete order
exports.deleteOrder = async (req, res) => {
  try {
    const { id } = req.params;
    if (isMongoConnected()) {
      const deleted = await Order.findByIdAndDelete(id);
      if (!deleted) return res.status(404).json({ success: false, message: 'Order not found' });
      return res.status(200).json({ success: true, message: 'Order deleted successfully' });
    } else {
      let orders = readLocalData('orders', initialOrders);
      const initialLen = orders.length;
      orders = orders.filter(o => o._id !== id && o.id !== id);
      if (orders.length === initialLen) return res.status(404).json({ success: false, message: 'Order not found' });
      writeLocalData('orders', orders);
      return res.status(200).json({ success: true, message: 'Order deleted successfully' });
    }
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error deleting order', error: error.message });
  }
};
