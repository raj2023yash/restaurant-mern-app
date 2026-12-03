const MenuItem = require('../models/MenuItem');
const { isMongoConnected, readLocalData, writeLocalData } = require('../config/db');
const { initialMenuItems } = require('../seed/seedData');

// GET /api/menu - Fetch all menu items
exports.getMenu = async (req, res) => {
  try {
    if (isMongoConnected()) {
      const items = await MenuItem.find().sort({ createdAt: -1 });
      return res.status(200).json({ success: true, count: items.length, data: items });
    } else {
      const items = readLocalData('menu', initialMenuItems);
      return res.status(200).json({ success: true, count: items.length, data: items });
    }
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error fetching menu', error: error.message });
  }
};

// GET /api/menu/:id - Fetch single item
exports.getMenuItemById = async (req, res) => {
  try {
    const { id } = req.params;
    if (isMongoConnected()) {
      const item = await MenuItem.findById(id);
      if (!item) return res.status(404).json({ success: false, message: 'Menu item not found' });
      return res.status(200).json({ success: true, data: item });
    } else {
      const items = readLocalData('menu', initialMenuItems);
      const item = items.find(i => i._id === id || i.id === id);
      if (!item) return res.status(404).json({ success: false, message: 'Menu item not found' });
      return res.status(200).json({ success: true, data: item });
    }
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error fetching menu item', error: error.message });
  }
};

// POST /api/menu - Create a new menu item
exports.createMenuItem = async (req, res) => {
  try {
    const { name, description, price, image, category, isAvailable } = req.body;
    if (!name || !description || price == null || !image) {
      return res.status(400).json({
        success: false,
        message: 'Please provide food name, description, price, and image'
      });
    }

    if (isMongoConnected()) {
      const newItem = await MenuItem.create({
        name,
        description,
        price: Number(price),
        image,
        category: category || 'Chef Special',
        isAvailable: isAvailable !== undefined ? isAvailable : true
      });
      return res.status(201).json({ success: true, message: 'Food item created successfully', data: newItem });
    } else {
      const items = readLocalData('menu', initialMenuItems);
      const newItem = {
        _id: 'menu_' + Date.now(),
        name,
        description,
        price: Number(price),
        image,
        category: category || 'Chef Special',
        isAvailable: isAvailable !== undefined ? isAvailable : true,
        createdAt: new Date().toISOString()
      };
      items.unshift(newItem);
      writeLocalData('menu', items);
      return res.status(201).json({ success: true, message: 'Food item created successfully', data: newItem });
    }
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error creating menu item', error: error.message });
  }
};

// PUT /api/menu/:id - Update menu item
exports.updateMenuItem = async (req, res) => {
  try {
    const { id } = req.params;
    if (isMongoConnected()) {
      const updated = await MenuItem.findByIdAndUpdate(id, req.body, { new: true, runValidators: true });
      if (!updated) return res.status(404).json({ success: false, message: 'Menu item not found' });
      return res.status(200).json({ success: true, message: 'Menu item updated', data: updated });
    } else {
      let items = readLocalData('menu', initialMenuItems);
      const index = items.findIndex(i => i._id === id || i.id === id);
      if (index === -1) return res.status(404).json({ success: false, message: 'Menu item not found' });
      items[index] = { ...items[index], ...req.body, updatedAt: new Date().toISOString() };
      writeLocalData('menu', items);
      return res.status(200).json({ success: true, message: 'Menu item updated', data: items[index] });
    }
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error updating menu item', error: error.message });
  }
};

// DELETE /api/menu/:id - Delete menu item
exports.deleteMenuItem = async (req, res) => {
  try {
    const { id } = req.params;
    if (isMongoConnected()) {
      const deleted = await MenuItem.findByIdAndDelete(id);
      if (!deleted) return res.status(404).json({ success: false, message: 'Menu item not found' });
      return res.status(200).json({ success: true, message: 'Menu item deleted successfully', data: deleted });
    } else {
      let items = readLocalData('menu', initialMenuItems);
      const initialLen = items.length;
      items = items.filter(i => i._id !== id && i.id !== id);
      if (items.length === initialLen) return res.status(404).json({ success: false, message: 'Menu item not found' });
      writeLocalData('menu', items);
      return res.status(200).json({ success: true, message: 'Menu item deleted successfully' });
    }
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error deleting menu item', error: error.message });
  }
};
