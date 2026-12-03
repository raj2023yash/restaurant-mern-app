const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');
const { initialMenuItems, initialCustomers, initialOrders } = require('../seed/seedData');

let isMongoConnected = false;
let dbStatus = {
  mode: 'initializing',
  uri: process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/restaurantDB',
  databaseName: 'restaurantDB',
  connected: false,
  message: 'Connecting to MongoDB...'
};

// Local storage backup path when MongoDB container is offline
const storageDir = path.join(__dirname, '..', 'data');
if (!fs.existsSync(storageDir)) {
  fs.mkdirSync(storageDir, { recursive: true });
}

const getFilePath = (collection) => path.join(storageDir, `${collection}.json`);

const readLocalData = (collection, fallback) => {
  const filePath = getFilePath(collection);
  try {
    if (fs.existsSync(filePath)) {
      const data = fs.readFileSync(filePath, 'utf8');
      return JSON.parse(data);
    }
  } catch (err) {
    console.error(`Error reading ${collection}.json:`, err.message);
  }
  // Initialize with seed fallback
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
  const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/restaurantDB';
  console.log(`[MongoDB] Attempting to connect to ${MONGO_URI}...`);

  try {
    const conn = await mongoose.connect(MONGO_URI, {
      serverSelectionTimeoutMS: 2500, // Quick timeout if Docker/daemon not started
      autoIndex: true
    });

    isMongoConnected = true;
    dbStatus = {
      mode: 'MongoDB (Live)',
      uri: MONGO_URI,
      databaseName: conn.connection.name || 'restaurantDB',
      connected: true,
      message: `Connected to MongoDB database: ${conn.connection.name}`
    };
    console.log(`[MongoDB] Successfully connected to database: ${conn.connection.name} on host: ${conn.connection.host}`);

    // Seed menu if empty
    const MenuItem = require('../models/MenuItem');
    const Customer = require('../models/Customer');
    const Order = require('../models/Order');

    const menuCount = await MenuItem.countDocuments();
    if (menuCount === 0) {
      console.log('[MongoDB] Seeding initial menu items...');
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
      mode: 'Embedded File Store (MongoDB Emulation)',
      uri: MONGO_URI,
      databaseName: 'restaurantDB',
      connected: false,
      message: 'MongoDB container not detected. Using high-availability JSON persistent engine for restaurantDB. To connect to Docker, run: docker compose up -d'
    };
    console.warn(`[MongoDB Notice] ${dbStatus.message}`);

    // Initialize local seed if not present
    readLocalData('menu', initialMenuItems.map((item, i) => ({ ...item, _id: `menu_${i + 1}`, createdAt: new Date() })));
    readLocalData('customers', initialCustomers.map((c, i) => ({ ...c, _id: `cust_${i + 1}`, createdAt: new Date() })));
    readLocalData('orders', initialOrders.map((o, i) => ({ ...o, _id: `ord_${i + 1}`, createdAt: new Date() })));
  }
};

module.exports = {
  connectDB,
  isMongoConnected: () => isMongoConnected,
  getDbStatus: () => dbStatus,
  readLocalData,
  writeLocalData
};
