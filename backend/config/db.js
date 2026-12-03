const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');
const { initialMenuItems, initialCustomers, initialOrders } = require('../seed/seedData');

let isMongoConnected = false;
const defaultUri = 'mongodb://127.0.0.1:27017/food';
let dbStatus = {
  mode: 'initializing',
  uri: process.env.MONGODB_URI || process.env.MONGO_URI || defaultUri,
  databaseName: 'food',
  connected: false,
  message: 'Connecting to MongoDB...'
};

// Local storage backup path when MongoDB container/Atlas is offline
const storageDir = path.join(__dirname, '..', 'data');
if (!fs.existsSync(storageDir)) {
  fs.mkdirSync(storageDir, { recursive: true });
}

const getFilePath = (collection) => path.join(storageDir, `${collection}.json`);

const readLocalData = (collection, fallback = []) => {
  const filePath = getFilePath(collection);
  try {
    if (fs.existsSync(filePath)) {
      const data = fs.readFileSync(filePath, 'utf8');
      return JSON.parse(data);
    }
  } catch (err) {
    console.error(`Error reading ${collection}.json:`, err.message);
  }
  fs.writeFileSync(filePath, JSON.stringify(fallback, null, 2));
  return fallback;
};

const writeLocalData = (collection, data) => {
  try {
    fs.writeFileSync(getFilePath(collection), JSON.stringify(data, null, 2));
  } catch (err) {
    console.error(`Error writing to ${collection}.json:`, err.message);
  }
};

const connectDB = async () => {
  const MONGODB_URI = process.env.MONGODB_URI || process.env.MONGO_URI || defaultUri;
  const maskedUri = MONGODB_URI.replace(/\/\/([^:]+):([^@]+)@/, '//$1:****@');
  console.log(`[MongoDB] Attempting to connect to ${maskedUri}...`);

  try {
    const conn = await mongoose.connect(MONGODB_URI, {
      serverSelectionTimeoutMS: 5000,
      autoIndex: true
    });

    isMongoConnected = true;
    dbStatus = {
      mode: MONGODB_URI.includes('mongodb+srv://') ? 'MongoDB Atlas (Live)' : 'MongoDB (Live)',
      uri: maskedUri,
      databaseName: conn.connection.name || 'food',
      connected: true,
      message: `Connected to MongoDB database: ${conn.connection.name}`
    };
    console.log(`[MongoDB] Successfully connected to database: ${conn.connection.name} on host: ${conn.connection.host}`);

    // Seed menu_data, customers, and orders if empty
    const MenuItem = require('../models/MenuItem');
    const Customer = require('../models/Customer');
    const Order = require('../models/Order');

    const menuCount = await MenuItem.countDocuments();
    if (menuCount === 0) {
      console.log('[MongoDB] Seeding initial menu_data items...');
      await MenuItem.insertMany(initialMenuItems);
    }

    const customerCount = await Customer.countDocuments();
    if (customerCount === 0) {
      console.log('[MongoDB] Seeding initial customers...');
      await Customer.insertMany(initialCustomers);
    }

    const orderCount = await Order.countDocuments();
    if (orderCount === 0) {
      console.log('[MongoDB] Seeding initial orders...');
      await Order.insertMany(initialOrders);
    }
  } catch (error) {
    isMongoConnected = false;
    dbStatus = {
      mode: 'Embedded File Store (MongoDB Fallback)',
      uri: maskedUri,
      databaseName: 'food',
      connected: false,
      message: 'MongoDB instance not detected. Using local JSON persistence for food database. Set MONGODB_URI in .env to connect to local MongoDB or MongoDB Atlas.'
    };
    console.warn(`[MongoDB Notice] ${dbStatus.message}`);

    readLocalData('menu', initialMenuItems.map((item, i) => ({ ...item, _id: `menu_${i + 1}`, createdAt: new Date() })));
    readLocalData('customers', initialCustomers.map((c, i) => ({ ...c, _id: `cust_${i + 1}`, createdAt: new Date() })));
    readLocalData('orders', initialOrders.map((o, i) => ({ ...o, _id: `ord_${i + 1}`, createdAt: new Date() })));
    readLocalData('users', []);
  }
};

module.exports = {
  connectDB,
  isMongoConnected: () => isMongoConnected,
  getDbStatus: () => dbStatus,
  readLocalData,
  writeLocalData
};
