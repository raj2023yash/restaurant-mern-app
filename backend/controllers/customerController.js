const Customer = require('../models/Customer');
const { isMongoConnected, readLocalData, writeLocalData } = require('../config/db');
const { initialCustomers } = require('../seed/seedData');

// GET /api/customers - Fetch all registered customers
exports.getCustomers = async (req, res) => {
  try {
    if (isMongoConnected()) {
      const customers = await Customer.find().sort({ updatedAt: -1 });
      return res.status(200).json({ success: true, count: customers.length, data: customers });
    } else {
      const customers = readLocalData('customers', initialCustomers);
      return res.status(200).json({ success: true, count: customers.length, data: customers });
    }
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error fetching customers', error: error.message });
  }
};

// GET /api/customers/:id
exports.getCustomerById = async (req, res) => {
  try {
    const { id } = req.params;
    if (isMongoConnected()) {
      const customer = await Customer.findById(id);
      if (!customer) return res.status(404).json({ success: false, message: 'Customer not found' });
      return res.status(200).json({ success: true, data: customer });
    } else {
      const customers = readLocalData('customers', initialCustomers);
      const customer = customers.find(c => c._id === id || c.id === id);
      if (!customer) return res.status(404).json({ success: false, message: 'Customer not found' });
      return res.status(200).json({ success: true, data: customer });
    }
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error fetching customer', error: error.message });
  }
};

// POST /api/customers
exports.createCustomer = async (req, res) => {
  try {
    const { name, mobileNumber, deliveryAddress } = req.body;
    if (!name || !mobileNumber || !deliveryAddress) {
      return res.status(400).json({ success: false, message: 'Customer name, mobile number and delivery address required' });
    }

    if (isMongoConnected()) {
      const newCustomer = await Customer.create({ name, mobileNumber, deliveryAddress, totalOrders: 1 });
      return res.status(201).json({ success: true, data: newCustomer });
    } else {
      const customers = readLocalData('customers', initialCustomers);
      const newCustomer = {
        _id: 'cust_' + Date.now(),
        name,
        mobileNumber,
        deliveryAddress,
        totalOrders: 1,
        createdAt: new Date().toISOString()
      };
      customers.unshift(newCustomer);
      writeLocalData('customers', customers);
      return res.status(201).json({ success: true, data: newCustomer });
    }
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error creating customer', error: error.message });
  }
};

// DELETE /api/customers/:id
exports.deleteCustomer = async (req, res) => {
  try {
    const { id } = req.params;
    if (isMongoConnected()) {
      const deleted = await Customer.findByIdAndDelete(id);
      if (!deleted) return res.status(404).json({ success: false, message: 'Customer not found' });
      return res.status(200).json({ success: true, message: 'Customer deleted successfully' });
    } else {
      let customers = readLocalData('customers', initialCustomers);
      const before = customers.length;
      customers = customers.filter(c => c._id !== id && c.id !== id);
      if (customers.length === before) return res.status(404).json({ success: false, message: 'Customer not found' });
      writeLocalData('customers', customers);
      return res.status(200).json({ success: true, message: 'Customer deleted successfully' });
    }
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error deleting customer', error: error.message });
  }
};
