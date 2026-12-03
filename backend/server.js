const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const { connectDB, getDbStatus, isMongoConnected, readLocalData, writeLocalData } = require('./config/db');
const { initialMenuItems, initialCustomers, initialOrders } = require('./seed/seedData');

const authRoutes = require('./routes/authRoutes');
const menuRoutes = require('./routes/menuRoutes');
const customerRoutes = require('./routes/customerRoutes');
const orderRoutes = require('./routes/orderRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

// CORS Configuration (supports comma-separated origins in production)
const corsOrigin = process.env.CORS_ORIGIN || '*';
const corsOptions = corsOrigin === '*'
  ? { origin: '*' }
  : { origin: corsOrigin.split(',').map((o) => o.trim()), credentials: true };

app.use(cors(corsOptions));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Connect to MongoDB (food database)
connectDB();

// Root health route for cloud platforms (Render)
app.get('/', (req, res) => {
  res.json({
    success: true,
    service: "What's Fare Fair - Restaurant MERN Backend",
    database: getDbStatus().databaseName,
    endpoints: ['/api/auth', '/api/menu', '/api/orders', '/api/customers', '/api/status']
  });
});

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/menu', menuRoutes);
app.use('/api/customers', customerRoutes);
app.use('/api/orders', orderRoutes);

// Health & Database Status route
app.get('/api/status', async (req, res) => {
  const status = getDbStatus();
  let counts = { menu_data: 0, customers: 0, orders: 0, users: 0 };

  try {
    if (isMongoConnected()) {
      const MenuItem = require('./models/MenuItem');
      const Customer = require('./models/Customer');
      const Order = require('./models/Order');
      const User = require('./models/User');
      counts.menu_data = await MenuItem.countDocuments();
      counts.customers = await Customer.countDocuments();
      counts.orders = await Order.countDocuments();
      counts.users = await User.countDocuments();
    } else {
      counts.menu_data = readLocalData('menu', initialMenuItems).length;
      counts.customers = readLocalData('customers', initialCustomers).length;
      counts.orders = readLocalData('orders', initialOrders).length;
      counts.users = readLocalData('users', []).length;
    }
  } catch (e) {
    console.error('Count check error:', e.message);
  }

  res.json({
    restaurant: "What's Fare Fair",
    project: "Restaurant Food Ordering Web Application (MERN)",
    status: "online",
    database: {
      ...status,
      collections: ['menu_data', 'customers', 'orders', 'users'],
      counts
    },
    timestamp: new Date().toISOString()
  });
});

// Demo Data Reset route (convenient for testing and presentations)
app.post('/api/reset-demo', async (req, res) => {
  try {
    if (isMongoConnected()) {
      const MenuItem = require('./models/MenuItem');
      const Customer = require('./models/Customer');
      const Order = require('./models/Order');

      await MenuItem.deleteMany({});
      await Customer.deleteMany({});
      await Order.deleteMany({});

      await MenuItem.insertMany(initialMenuItems);
      await Customer.insertMany(initialCustomers);
      await Order.insertMany(initialOrders);
    } else {
      writeLocalData('menu', initialMenuItems.map((item, i) => ({ ...item, _id: `menu_${i + 1}`, createdAt: new Date() })));
      writeLocalData('customers', initialCustomers.map((c, i) => ({ ...c, _id: `cust_${i + 1}`, createdAt: new Date() })));
      writeLocalData('orders', initialOrders.map((o, i) => ({ ...o, _id: `ord_${i + 1}`, createdAt: new Date() })));
    }

    res.json({ success: true, message: 'Database reset to initial demo state successfully' });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// Start Server
app.listen(PORT, () => {
  console.log(`=======================================================`);
  console.log(` What's Fare Fair - Restaurant MERN Backend Running`);
  console.log(` Port:          http://localhost:${PORT}`);
  console.log(` API Auth:      http://localhost:${PORT}/api/auth`);
  console.log(` API Menu:      http://localhost:${PORT}/api/menu`);
  console.log(` API Orders:    http://localhost:${PORT}/api/orders`);
  console.log(` API Customers: http://localhost:${PORT}/api/customers`);
  console.log(` API Status:    http://localhost:${PORT}/api/status`);
  console.log(`=======================================================`);
});

module.exports = app;
