# Web Application Projects with React (CSE 3395)
## B.Tech CSIT – 5th Semester (Academic Year 2026–2027)
### Minor Project Report on: Restaurant MERN Application ("What's Fare Fair")

---

# Index

| SL. NO. | Name of Program | Page No. | Remarks |
| :---: | :--- | :---: | :---: |
| **1.** | **Abstract** | **2** | |
| **2.** | **Introduction** | **3** | |
| **3.** | **Frontend Components** | **4–15** | |
| | 3.1 main.jsx | 4 | |
| | 3.2 App.jsx | 4 | |
| | 3.3 api.js | 5 | |
| | 3.4 Navbar.jsx | 6 | |
| | 3.5 Banner.jsx | 7 | |
| | 3.6 FeatureCards.jsx | 7 | |
| | 3.7 MenuSection.jsx | 8 | |
| | 3.8 WorkingHours.jsx | 9 | |
| | 3.9 OrderFormModal.jsx | 10 | |
| | 3.10 ManageMenuModal.jsx | 11 | |
| | 3.11 OrdersPage.jsx | 12 | |
| | 3.12 AdminPage.jsx | 13 | |
| | 3.13 index.css | 14 | |
| | 3.14 vite.config.js | 15 | |
| **4.** | **Database** | **16–17** | |
| | 4.1 MongoDB in Docker | 16 | |
| | 4.2 Record Schema (menu, customers, orders) | 16 | |
| | 4.3 mongo_crud_operations.js | 17 | |
| **5.** | **Screenshot of Outputs** | **18–20** | |
| | Figure 5.1: Landing page – banner, About Us, Menu & Working Hours | 18 | |
| | Figure 5.2: Menu page – responsive grid with Broccoli Pie, Eggplant Smoothie | 18 | |
| | Figure 5.3: Working Hours component – daily schedule & open/closed badge | 19 | |
| | Figure 5.4: Live Orders page – customer orders list & status updates | 19 | |
| | Figure 5.5: Database & CRUD Admin page – live collection inspector | 20 | |
| **6.** | **Conclusion** | **21** | |

---
\pagebreak

# 1. Abstract

**What's Fare Fair** is a full-stack, responsive Restaurant Food Ordering Web Application developed using the **MERN stack** (MongoDB, Express.js, React.js, and Node.js). Its primary objective is to modernize restaurant operations and provide customers with an interactive, transparent platform to browse organic dishes, inspect business hours, and place food orders with instant price-quantity computations.

The frontend is constructed using React 18, Vite, and React Router, utilizing modern functional components, JSX syntax, unidirectional props, hooks (`useState`, `useEffect`), controlled forms, and conditional rendering. The landing page showcases the restaurant brand identity, a large vegetable harvest banner, restaurant overview, and three prominent feature sections (*About Us*, *Our Menu*, and *Working Hours*). The responsive menu features signature dishes including *Broccoli Pie*, *Eggplant Smoothie*, and *Watermelon Sushi*, with integrated ordering buttons. Clicking "Order Now" triggers an interactive modal capturing customer details, calculating `Total Amount = Price × Quantity` dynamically, and issuing an order receipt.

On the backend, an Express server integrated with Mongoose ORM connects the client to a MongoDB database named `restaurantDB`, containerized inside Docker. The database maintains three synchronized collections: `menu`, `customers`, and `orders`. Complete CRUD operations (Create, Read, Update, Delete) are demonstrated both through the application UI and via automated `mongosh` shell scripts. The project demonstrates the seamless integration of component-driven frontends, RESTful APIs, and NoSQL databases, delivering a robust, user-interactive web solution.

---
\pagebreak

# 2. Introduction

The Restaurant MERN Application is an interactive, single-page web application (SPA) designed to solve the challenges of traditional manual order intake. Customers can explore the restaurant's healthy culinary offerings, inspect live operating hours, configure quantities, and submit orders that persist directly into the database without requiring technical expertise.

The architecture cleanly decouples client and server responsibilities: the React client on port 3000 handles user interaction, state tracking, and view transitions, while the Node.js/Express server on port 5000 validates payloads, manages business calculations, and interfaces with `restaurantDB` via Mongoose.

### Key Features
- **Landing Page:** Restaurant branding (*What's Fare Fair*), high-definition vegetable banner image with overlay pill *"Welcome to What's Fare Fair"*, concise description of the community-driven eatery, and three feature sections (*About Us*, *Menu*, and *Working Hours*).
- **Responsive Menu Grid:** Visual cards presenting at least 6 food items (featuring *Broccoli Pie* at $12.99, *Eggplant Smoothie* at $5.99, and *Watermelon Sushi* at $8.99) with food name, description, price, food image, and *Order Now* action button.
- **Dedicated Working Hours Component:** Tabular schedule displaying Monday (*CLOSED*), Tuesday–Saturday (*Open: 11 Closed: 22*), and Sunday (*Open: 12 Closed: 20*), augmented with an automatic Open/Closed indicator.
- **Food Ordering Interface & Live Calculator:** Modal capturing Customer Name, Mobile Number, Food Item, Quantity, and Delivery Address, evaluating `Total Amount = Price × Quantity` in real-time before persisting the order.
- **Live Orders Tracking Dashboard:** Lists incoming customer orders with active status progression (`Confirmed` ➔ `Preparing` ➔ `Out for Delivery` ➔ `Delivered`) and deletion.
- **Database CRUD & Admin Inspector:** Real-time visibility into `restaurantDB` collections (`menu`, `customers`, `orders`) with demo reset capabilities and `mongosh` commands.

### Technologies Used
| Technology | Purpose |
| :--- | :--- |
| **React 18** | Functional component UI with JSX, hooks (`useState`, `useEffect`), and props |
| **Vite** | Lightning-fast development server and asset bundler (`localhost:3000`) |
| **React Router DOM** | Client-side routing between Home, Menu, Hours, Orders, and Admin |
| **Node.js + Express** | High-performance RESTful API backend (`localhost:5000`) |
| **MongoDB 7 (Docker)** | NoSQL document database (`restaurantDB`) with collections `menu`, `customers`, `orders` |
| **Mongoose ODM** | Object Data Modeling, schema validation, and database access |
| **CSS3** | Polished, responsive layout matching project reference screenshots |

---
\pagebreak

# 3. Frontend Components

The frontend is organized into modular components, route-level pages, an API service module, and styling files. Each entry below details the file location, concise purpose, and complete source code.

---

### 3.1 main.jsx
**Purpose:** Application entry point. Mounts the root React component into the DOM tree wrapped in `React.StrictMode` and `BrowserRouter`.

```javascript
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
```

---

### 3.2 App.jsx
**Purpose:** Central application coordinator. Initializes global state for `menu` and `orders`, orchestrates React Router endpoints, controls order/menu modal dialogues, and renders global toast feedback.

```javascript
import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import OrderFormModal from './components/OrderFormModal';
import ManageMenuModal from './components/ManageMenuModal';
import LandingPage from './pages/LandingPage';
import MenuPage from './pages/MenuPage';
import HoursPage from './pages/HoursPage';
import OrdersPage from './pages/OrdersPage';
import AdminPage from './pages/AdminPage';
import { api } from './services/api';

export default function App() {
  const [menu, setMenu] = useState([]);
  const [orders, setOrders] = useState([]);
  const [selectedFood, setSelectedFood] = useState(null);
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [toastMessage, setToastMessage] = useState('');

  const loadData = async () => {
    try {
      setLoading(true);
      const [menuData, ordersData] = await Promise.all([
        api.getMenu(),
        api.getOrders()
      ]);
      setMenu(menuData);
      setOrders(ordersData);
    } catch (err) {
      console.error('Error fetching data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 3500);
  };

  const handleOpenOrder = (foodItem = null) => {
    setSelectedFood(foodItem);
    setIsOrderModalOpen(true);
  };

  const handleOrderPlaced = async (orderPayload) => {
    const created = await api.createOrder(orderPayload);
    setOrders((prev) => [created, ...prev]);
    showToast(`Order for ${created.foodItem} placed successfully!`);
    return created;
  };

  const handleAddMenuItem = async (itemData) => {
    const newItem = await api.createMenuItem(itemData);
    setMenu((prev) => [newItem, ...prev]);
    showToast(`Added "${newItem.name}" to menu!`);
    return newItem;
  };

  const handleDeleteMenuItem = async (id) => {
    if (!window.confirm('Delete this menu item?')) return;
    await api.deleteMenuItem(id);
    setMenu((prev) => prev.filter(i => (i._id || i.id) !== id));
    showToast('Menu item deleted');
  };

  const handleUpdateOrderStatus = async (id, newStatus) => {
    await api.updateOrderStatus(id, newStatus);
    setOrders((prev) => prev.map(o => (o._id || o.id) === id ? { ...o, status: newStatus } : o));
    showToast(`Order status updated to "${newStatus}"`);
  };

  const handleDeleteOrder = async (id) => {
    if (!window.confirm('Delete this order?')) return;
    await api.deleteOrder(id);
    setOrders((prev) => prev.filter(o => (o._id || o.id) !== id));
    showToast('Order removed');
  };

  return (
    <BrowserRouter>
      <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        <Navbar 
          onOpenOrderModal={handleOpenOrder} 
          orderCount={orders.filter(o => o.status !== 'Delivered' && o.status !== 'Cancelled').length}
        />

        {toastMessage && (
          <div className="toast">
            <span>●</span> {toastMessage}
          </div>
        )}

        <main style={{ flex: 1, paddingBottom: 40 }}>
          <Routes>
            <Route path="/" element={<LandingPage menu={menu} onOrder={handleOpenOrder} onOpenAddModal={() => setIsAddModalOpen(true)} />} />
            <Route path="/menu" element={<MenuPage menu={menu} onOrder={handleOpenOrder} onOpenAddModal={() => setIsAddModalOpen(true)} />} />
            <Route path="/hours" element={<HoursPage />} />
            <Route path="/orders" element={<OrdersPage orders={orders} onRefresh={loadData} onUpdateStatus={handleUpdateOrderStatus} onDeleteOrder={handleDeleteOrder} />} />
            <Route path="/admin" element={<AdminPage menu={menu} orders={orders} onDeleteMenuItem={handleDeleteMenuItem} onRefreshAll={loadData} />} />
          </Routes>
        </main>

        <Footer />

        <OrderFormModal isOpen={isOrderModalOpen} onClose={() => setIsOrderModalOpen(false)} selectedFood={selectedFood} menu={menu} onOrderPlaced={handleOrderPlaced} />
        <ManageMenuModal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} onAddMenuItem={handleAddMenuItem} />
      </div>
    </BrowserRouter>
  );
}
```

---

### 3.3 api.js
**Purpose:** Centralized API client module connecting the React frontend to Express backend endpoints (`/api/menu`, `/api/orders`, `/api/customers`, `/api/status`).

```javascript
const API_BASE = '/api';

export const api = {
  async getMenu() {
    const res = await fetch(`${API_BASE}/menu`);
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Failed to fetch menu');
    return data.data;
  },

  async createMenuItem(itemData) {
    const res = await fetch(`${API_BASE}/menu`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(itemData)
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Failed to create menu item');
    return data.data;
  },

  async deleteMenuItem(id) {
    const res = await fetch(`${API_BASE}/menu/${id}`, { method: 'DELETE' });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Failed to delete menu item');
    return data;
  },

  async getOrders() {
    const res = await fetch(`${API_BASE}/orders`);
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Failed to fetch orders');
    return data.data;
  },

  async createOrder(orderData) {
    const res = await fetch(`${API_BASE}/orders`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(orderData)
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Failed to place order');
    return data.data;
  },

  async updateOrderStatus(id, status) {
    const res = await fetch(`${API_BASE}/orders/${id}/status`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Failed to update order status');
    return data.data;
  },

  async deleteOrder(id) {
    const res = await fetch(`${API_BASE}/orders/${id}`, { method: 'DELETE' });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Failed to delete order');
    return data;
  },

  async getCustomers() {
    const res = await fetch(`${API_BASE}/customers`);
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Failed to fetch customers');
    return data.data;
  },

  async getStatus() {
    const res = await fetch(`${API_BASE}/status`);
    return await res.json();
  },

  async resetDemo() {
    const res = await fetch(`${API_BASE}/reset-demo`, { method: 'POST' });
    return await res.json();
  }
};
```

---

### 3.4 Navbar.jsx
**Purpose:** Top navigation bar displaying brand identity, direct routing links with active indicators, live pending orders badge, and quick "Order Now" action button.

```javascript
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Utensils, ShoppingBag } from 'lucide-react';

export default function Navbar({ onOpenOrderModal, orderCount = 0 }) {
  const location = useLocation();
  const isActive = (path) => location.pathname === path;

  return (
    <header className="navbar">
      <div className="container nav-content">
        <Link to="/" className="nav-brand">
          <div className="brand-logo-icon">
            <Utensils size={20} />
          </div>
          <div className="brand-text">
            <h1>What's Fare Fair</h1>
            <span className="brand-tagline">Organic & Healthy Cuisine</span>
          </div>
        </Link>

        <nav className="nav-links">
          <Link to="/" className={`nav-link ${isActive('/') ? 'active' : ''}`}>Home</Link>
          <Link to="/menu" className={`nav-link ${isActive('/menu') ? 'active' : ''}`}>Our Menu</Link>
          <Link to="/hours" className={`nav-link ${isActive('/hours') ? 'active' : ''}`}>Working Hours</Link>
          <Link to="/orders" className={`nav-link ${isActive('/orders') ? 'active' : ''}`}>
            Live Orders
            {orderCount > 0 && <span className="badge" style={{ marginLeft: 6 }}>{orderCount}</span>}
          </Link>
          <Link to="/admin" className={`nav-link ${isActive('/admin') ? 'active' : ''}`}>Database & CRUD</Link>
        </nav>

        <div className="nav-actions">
          <button className="btn-primary" onClick={() => onOpenOrderModal(null)}>
            <ShoppingBag size={16} /> Order Now
          </button>
        </div>
      </div>
    </header>
  );
}
```

---

### 3.5 Banner.jsx
**Purpose:** Matches assignment reference screenshot 1: renders the high-definition fresh vegetable harvest hero banner with overlay badge *"Welcome to What's Fare Fair"*.

```javascript
import React from 'react';

export default function Banner() {
  return (
    <div className="hero-banner-wrapper">
      <div className="banner-img-container">
        <img
          src="https://images.unsplash.com/photo-1610348725531-843dff563e2c?auto=format&fit=crop&w=1400&q=80"
          alt="Fresh vegetables banner - What's Fare Fair"
          className="banner-img"
        />
        <div className="banner-overlay">
          <div className="banner-pill">
            Welcome to What's Fare Fair
          </div>
        </div>
      </div>
    </div>
  );
}
```

---

### 3.6 FeatureCards.jsx
**Purpose:** Matches assignment reference screenshot 1: renders the three feature cards (*About Us*, *Menu*, and *Working Hours*) with descriptions and action buttons.

```javascript
import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function FeatureCards() {
  const navigate = useNavigate();

  return (
    <div className="features-grid">
      <div className="feature-card">
        <div>
          <h3>About us</h3>
          <p>We are a local, community-driven restaurant focused on healthy food.</p>
        </div>
      </div>

      <div className="feature-card">
        <div>
          <h3>Menu</h3>
          <p>With a delicious listing, you have lots of tasty food to choose from.</p>
        </div>
        <button className="btn-card-action" onClick={() => navigate('/menu')}>
          View Menu
        </button>
      </div>

      <div className="feature-card">
        <div>
          <h3>Working Hours</h3>
          <p>We try to stay open so you get the food you want when you want it.</p>
        </div>
        <button className="btn-card-action" onClick={() => navigate('/hours')}>
          View Hours
        </button>
      </div>
    </div>
  );
}
```

---

### 3.7 MenuSection.jsx
**Purpose:** Matches assignment reference screenshot 2: renders the responsive food item grid displaying *Broccoli Pie*, *Eggplant Smoothie*, *Watermelon Sushi*, and other dishes with search and category filters.

```javascript
import React, { useState } from 'react';
import { Search, Plus } from 'lucide-react';

export default function MenuSection({ menu = [], onOrder, onOpenAddModal }) {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', ...new Set(menu.map(item => item.category).filter(Boolean))];

  const filteredMenu = menu.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(search.toLowerCase()) ||
                          item.description.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <section id="menu-section">
      <div className="section-header">
        <h2>Our Menu</h2>
        <p>Fresh, healthy, and thoughtfully prepared every single day</p>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 16, marginBottom: 28 }}>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              style={{
                padding: '6px 14px',
                borderRadius: 20,
                fontSize: '0.85rem',
                fontWeight: 600,
                background: selectedCategory === cat ? 'var(--primary)' : '#f1f5f9',
                color: selectedCategory === cat ? '#ffffff' : 'var(--text-muted)'
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <input
            type="text"
            placeholder="Search dishes..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="form-input"
            style={{ width: 220 }}
          />
          {onOpenAddModal && (
            <button className="btn-secondary" onClick={onOpenAddModal}>
              <Plus size={16} /> Add Dish
            </button>
          )}
        </div>
      </div>

      <div className="menu-grid">
        {filteredMenu.map((item) => (
          <div key={item._id || item.name} className="food-card">
            <div className="food-image-wrapper">
              <img src={item.image} alt={item.name} className="food-image" />
              {item.category && <span className="food-category-badge">{item.category}</span>}
            </div>
            <div className="food-content">
              <h3 className="food-title">{item.name}</h3>
              <p className="food-desc">{item.description}</p>
              <div className="food-footer">
                <div className="food-price">${Number(item.price).toFixed(2)}</div>
                <button className="btn-order-now" onClick={() => onOrder(item)}>
                  Order Now
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
```

---

### 3.8 WorkingHours.jsx
**Purpose:** Matches assignment reference screenshot 2: renders the 7-day schedule grid with Monday marked as CLOSED and computes the real-time Open/Closed status.

```javascript
import React from 'react';
import { Clock } from 'lucide-react';

export default function WorkingHours() {
  const schedule = [
    { day: 'MONDAY', status: 'CLOSED', isClosed: true },
    { day: 'TUESDAY', open: '11', close: '22', isClosed: false },
    { day: 'WEDNESDAY', open: '11', close: '22', isClosed: false },
    { day: 'THURSDAY', open: '11', close: '22', isClosed: false },
    { day: 'FRIDAY', open: '11', close: '22', isClosed: false },
    { day: 'SATURDAY', open: '11', close: '22', isClosed: false },
    { day: 'SUNDAY', open: '12', close: '20', isClosed: false }
  ];

  const now = new Date();
  const dayNames = ['SUNDAY', 'MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY'];
  const currentDayName = dayNames[now.getDay()];
  const currentHour = now.getHours();
  const todaySchedule = schedule.find(s => s.day === currentDayName);
  const isOpenNow = todaySchedule && !todaySchedule.isClosed &&
                    currentHour >= parseInt(todaySchedule.open) &&
                    currentHour < parseInt(todaySchedule.close);

  return (
    <section className="hours-section" id="hours-section">
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div className="brand-logo-icon">
            <Clock size={22} />
          </div>
          <div>
            <h2 style={{ fontSize: '1.45rem', fontWeight: 800 }}>Our Hours</h2>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>Visit our cozy restaurant or order online during service hours</p>
          </div>
        </div>

        <div style={{
          padding: '6px 14px',
          borderRadius: 20,
          background: isOpenNow ? '#ecfdf5' : '#fef2f2',
          border: `1px solid ${isOpenNow ? '#a7f3d0' : '#fecaca'}`,
          fontSize: '0.85rem',
          fontWeight: 600,
          color: isOpenNow ? '#065f46' : '#991b1b'
        }}>
          {isOpenNow ? '● Open Now for Dining & Takeout' : '● Currently Closed (Accepting Advance Orders)'}
        </div>
      </div>

      <div className="hours-table">
        {schedule.map((item) => (
          <div key={item.day} className="hours-day-card">
            <div className="hours-day-name">{item.day}</div>
            {item.isClosed ? (
              <div className="hours-time closed">CLOSED</div>
            ) : (
              <div className="hours-time">
                <div>Open: {item.open}</div>
                <div style={{ marginTop: 4 }}>Closed: {item.close}</div>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
```

---

### 3.9 OrderFormModal.jsx
**Purpose:** Food ordering form modal. Captures Customer Name, Mobile Number, Food Item, Quantity, and Delivery Address, calculates `Total Amount = Price × Quantity` dynamically, and renders order confirmation receipt.

```javascript
import React, { useState, useEffect } from 'react';
import { X, CheckCircle, Calculator } from 'lucide-react';

export default function OrderFormModal({ isOpen, onClose, selectedFood, menu = [], onOrderPlaced }) {
  const [customerName, setCustomerName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [foodItem, setFoodItem] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [placedOrder, setPlacedOrder] = useState(null);

  useEffect(() => {
    if (selectedFood) {
      setFoodItem(selectedFood.name);
    } else if (menu.length > 0 && !foodItem) {
      setFoodItem(menu[0].name);
    }
  }, [selectedFood, menu]);

  if (!isOpen) return null;

  const activeItem = menu.find(i => i.name === foodItem) || selectedFood;
  const unitPrice = activeItem ? Number(activeItem.price) : 0;
  const totalAmount = (unitPrice * Math.max(1, parseInt(quantity, 10) || 1)).toFixed(2);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!customerName.trim() || !mobileNumber.trim() || !foodItem || !deliveryAddress.trim()) {
      return setError('Please fill in all required fields.');
    }
    setLoading(true);
    try {
      const result = await onOrderPlaced({
        customerName: customerName.trim(),
        mobileNumber: mobileNumber.trim(),
        foodItem,
        price: unitPrice,
        quantity: parseInt(quantity, 10),
        totalAmount: parseFloat(totalAmount),
        deliveryAddress: deliveryAddress.trim()
      });
      setPlacedOrder(result);
    } catch (err) {
      setError(err.message || 'Error submitting order');
    } finally {
      setLoading(false);
    }
  };

  const resetAndClose = () => {
    setPlacedOrder(null);
    setCustomerName('');
    setMobileNumber('');
    setQuantity(1);
    setDeliveryAddress('');
    setError('');
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={resetAndClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>{placedOrder ? 'Order Confirmed!' : 'Place Food Order'}</h3>
          <button className="modal-close-btn" onClick={resetAndClose}><X size={20} /></button>
        </div>

        <div className="modal-body">
          {placedOrder ? (
            <div style={{ textAlign: 'center', padding: '16px 8px' }}>
              <CheckCircle size={54} color="var(--success)" style={{ margin: '0 auto 12px auto' }} />
              <h4>Thank You, {placedOrder.customerName}!</h4>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', marginBottom: 20 }}>
                Your order for <strong>{placedOrder.quantity}x {placedOrder.foodItem}</strong> has been saved to MongoDB.
              </p>
              <div className="calculation-box" style={{ textAlign: 'left', marginBottom: 20 }}>
                <div>
                  <div>Order ID: {placedOrder._id || placedOrder.id}</div>
                  <div>Status: {placedOrder.status || 'Confirmed'}</div>
                </div>
                <div className="calc-total">${Number(placedOrder.totalAmount).toFixed(2)}</div>
              </div>
              <button className="btn-place-order" onClick={resetAndClose}>Done</button>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              {error && <div className="notice-error">{error}</div>}
              <div className="form-group">
                <label className="form-label">Customer Name</label>
                <input type="text" required value={customerName} onChange={(e) => setCustomerName(e.target.value)} className="form-input" />
              </div>
              <div className="form-group">
                <label className="form-label">Mobile Number</label>
                <input type="tel" required value={mobileNumber} onChange={(e) => setMobileNumber(e.target.value)} className="form-input" />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Food Item</label>
                  <select value={foodItem} onChange={(e) => setFoodItem(e.target.value)} className="form-select">
                    {menu.map((dish) => (
                      <option key={dish.name} value={dish.name}>{dish.name} (${Number(dish.price).toFixed(2)})</option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Quantity</label>
                  <div className="qty-control">
                    <button type="button" className="qty-btn" onClick={() => setQuantity(q => Math.max(1, q - 1))}>-</button>
                    <input type="number" min="1" value={quantity} onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value, 10) || 1))} className="qty-input" />
                    <button type="button" className="qty-btn" onClick={() => setQuantity(q => q + 1)}>+</button>
                  </div>
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Delivery Address</label>
                <textarea rows="2" required value={deliveryAddress} onChange={(e) => setDeliveryAddress(e.target.value)} className="form-textarea" />
              </div>
              <div className="calculation-box">
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontWeight: 700 }}>
                    <Calculator size={16} /> Total Amount = Price × Quantity
                  </div>
                  <div className="calc-formula">${unitPrice.toFixed(2)} × {quantity} item(s)</div>
                </div>
                <div className="calc-total">${totalAmount}</div>
              </div>
              <button type="submit" disabled={loading} className="btn-place-order">
                {loading ? 'Processing...' : 'Place Order'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
```

---

### 3.10 ManageMenuModal.jsx
**Purpose:** Dialog for adding new dishes to the `menu` collection in real time, demonstrating administrative CRUD creation directly from the UI.

```javascript
import React, { useState } from 'react';
import { X, PlusCircle } from 'lucide-react';

export default function ManageMenuModal({ isOpen, onClose, onAddMenuItem }) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [image, setImage] = useState('');
  const [category, setCategory] = useState('Chef Special');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !description || !price || !image) {
      return setError('Please fill in all required fields.');
    }
    setLoading(true);
    try {
      await onAddMenuItem({
        name: name.trim(),
        description: description.trim(),
        price: parseFloat(price),
        image: image.trim(),
        category,
        isAvailable: true
      });
      setName(''); setDescription(''); setPrice(''); setImage('');
      onClose();
    } catch (err) {
      setError(err.message || 'Failed to save food item');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <PlusCircle size={20} color="var(--primary)" />
            <h3>Add New Food Item to Menu</h3>
          </div>
          <button className="modal-close-btn" onClick={onClose}><X size={20} /></button>
        </div>
        <form onSubmit={handleSubmit} className="modal-body">
          {error && <div className="notice-error">{error}</div>}
          <div className="form-group">
            <label className="form-label">Food Name *</label>
            <input type="text" required value={name} onChange={(e) => setName(e.target.value)} className="form-input" />
          </div>
          <div className="form-group">
            <label className="form-label">Description *</label>
            <textarea rows="2" required value={description} onChange={(e) => setDescription(e.target.value)} className="form-textarea" />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Price ($) *</label>
              <input type="number" step="0.01" min="0.1" required value={price} onChange={(e) => setPrice(e.target.value)} className="form-input" />
            </div>
            <div className="form-group">
              <label className="form-label">Category</label>
              <select value={category} onChange={(e) => setCategory(e.target.value)} className="form-select">
                <option value="Main Dish">Main Dish</option>
                <option value="Appetizer">Appetizer</option>
                <option value="Beverage">Beverage</option>
                <option value="Salad">Salad</option>
                <option value="Dessert">Dessert</option>
              </select>
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">Image URL *</label>
            <input type="url" required value={image} onChange={(e) => setImage(e.target.value)} className="form-input" />
          </div>
          <button type="submit" disabled={loading} className="btn-place-order">
            {loading ? 'Adding...' : 'Add Food Item'}
          </button>
        </form>
      </div>
    </div>
  );
}
```

---

### 3.11 OrdersPage.jsx
**Purpose:** Renders customer orders fetched from MongoDB, displays computed totals, and provides interactive status updates (`Confirmed` ➔ `Preparing` ➔ `Out for Delivery` ➔ `Delivered`) and order deletion.

```javascript
import React, { useState } from 'react';
import { ShoppingBag, RefreshCw, Trash2 } from 'lucide-react';

export default function OrdersPage({ orders = [], onRefresh, onUpdateStatus, onDeleteOrder }) {
  const [filterStatus, setFilterStatus] = useState('All');
  const statuses = ['All', 'Confirmed', 'Preparing', 'Out for Delivery', 'Delivered', 'Cancelled'];

  const filteredOrders = orders.filter(order => filterStatus === 'All' || order.status === filterStatus);

  return (
    <div className="container" style={{ paddingTop: 20 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <div>
          <h1>Customer Orders (MongoDB restaurantDB)</h1>
          <p style={{ color: 'var(--text-muted)' }}>Live orders retrieved from the Express backend and Mongoose models.</p>
        </div>
        <button className="btn-secondary" onClick={onRefresh}>
          <RefreshCw size={16} /> Refresh Orders
        </button>
      </div>

      <div style={{ display: 'flex', gap: 8, marginBottom: 20 }}>
        {statuses.map(st => (
          <button
            key={st}
            onClick={() => setFilterStatus(st)}
            style={{
              padding: '6px 14px',
              borderRadius: 20,
              fontSize: '0.84rem',
              fontWeight: 600,
              background: filterStatus === st ? 'var(--primary)' : '#ffffff',
              color: filterStatus === st ? '#ffffff' : 'var(--text-muted)'
            }}
          >
            {st}
          </button>
        ))}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {filteredOrders.map(order => (
          <div key={order._id || order.id} className="panel" style={{ padding: 20 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}>
              <div>
                <strong>{order.customerName}</strong> • 📞 {order.mobileNumber}
              </div>
              <span className="badge">{order.status}</span>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14 }}>
              <div>
                <small>Food Item & Qty</small>
                <div>{order.foodItem} × {order.quantity} (@ ${Number(order.price || 0).toFixed(2)})</div>
              </div>
              <div>
                <small>Delivery Address</small>
                <div>{order.deliveryAddress}</div>
              </div>
              <div>
                <small>Total Calculation</small>
                <div style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--primary)' }}>
                  ${Number(order.totalAmount).toFixed(2)}
                </div>
              </div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 14, paddingTop: 10, borderTop: '1px solid #f1f5f9' }}>
              <select value={order.status} onChange={(e) => onUpdateStatus(order._id || order.id, e.target.value)}>
                <option value="Confirmed">Confirmed</option>
                <option value="Preparing">Preparing</option>
                <option value="Out for Delivery">Out for Delivery</option>
                <option value="Delivered">Delivered</option>
                <option value="Cancelled">Cancelled</option>
              </select>
              <button className="btn-danger btn-sm" onClick={() => onDeleteOrder(order._id || order.id)}>
                <Trash2 size={14} /> Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
```

---

### 3.12 AdminPage.jsx
**Purpose:** Administrative dashboard demonstrating live collection statistics (`menu`, `customers`, `orders`), registered customer tables, 1-click database demo reset, and a `mongosh` evaluation cheat sheet.

```javascript
import React, { useState, useEffect } from 'react';
import { Database, Server, RefreshCw, Users, Utensils, ShoppingBag } from 'lucide-react';
import { api } from '../services/api';

export default function AdminPage({ menu = [], orders = [], onRefreshAll }) {
  const [dbStatus, setDbStatus] = useState(null);
  const [customers, setCustomers] = useState([]);

  const loadData = async () => {
    const [statusRes, custRes] = await Promise.all([api.getStatus(), api.getCustomers()]);
    setDbStatus(statusRes);
    setCustomers(custRes);
  };

  useEffect(() => { loadData(); }, []);

  const handleReset = async () => {
    if (!window.confirm('Reset restaurantDB collections to demo state?')) return;
    await api.resetDemo();
    await loadData();
    await onRefreshAll();
  };

  return (
    <div className="container" style={{ paddingTop: 20 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <h1>Database & CRUD Management</h1>
        <div style={{ display: 'flex', gap: 10 }}>
          <button className="btn-secondary" onClick={loadData}><RefreshCw size={15} /> Refresh</button>
          <button className="btn-primary" onClick={handleReset}>Reset Demo DB</button>
        </div>
      </div>

      <div className="panel" style={{ padding: 20, marginBottom: 24 }}>
        <h3>Database: {dbStatus?.database?.databaseName || 'restaurantDB'}</h3>
        <p>Mode: {dbStatus?.database?.mode || 'Active'}</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16, marginTop: 16 }}>
          <div className="info-card"><span>menu</span><strong>{dbStatus?.database?.counts?.menu || menu.length} items</strong></div>
          <div className="info-card"><span>customers</span><strong>{dbStatus?.database?.counts?.customers || customers.length} customers</strong></div>
          <div className="info-card"><span>orders</span><strong>{dbStatus?.database?.counts?.orders || orders.length} orders</strong></div>
        </div>
      </div>

      <div className="panel" style={{ padding: 20 }}>
        <h3>Registered Customers (`customers`)</h3>
        <table style={{ width: '100%', marginTop: 12 }}>
          <thead>
            <tr><th>Name</th><th>Mobile</th><th>Address</th><th>Total Orders</th></tr>
          </thead>
          <tbody>
            {customers.map(c => (
              <tr key={c._id || c.mobileNumber}>
                <td>{c.name}</td><td>{c.mobileNumber}</td><td>{c.deliveryAddress}</td><td>{c.totalOrders || 1}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
```

---

### 3.13 index.css
**Purpose:** Global stylesheet defining the visual layout, color palette, buttons, cards, typography, and responsive media queries.

```css
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
:root {
  --primary: #0284c7; --primary-hover: #0369a1; --primary-light: #e0f2fe;
  --text-main: #1e293b; --text-muted: #64748b; --bg-main: #f8fafc;
  --bg-card: #ffffff; --border-color: #e2e8f0; --danger: #ef4444; --success: #10b981;
}
body { font-family: 'Inter', system-ui, sans-serif; background: var(--bg-main); color: var(--text-main); line-height: 1.6; }
.container { max-width: 1140px; margin: 0 auto; padding: 0 20px; }
.navbar { background: #fff; border-bottom: 1px solid var(--border-color); position: sticky; top: 0; z-index: 50; }
.nav-content { display: flex; align-items: center; justify-content: space-between; height: 70px; }
.nav-links { display: flex; gap: 20px; }
.nav-link.active { color: var(--primary); font-weight: 600; }
.btn-primary { background: var(--primary); color: #fff; padding: 9px 18px; border-radius: 6px; font-weight: 600; }
.btn-secondary { background: #fff; border: 1px solid var(--border-color); color: var(--primary); padding: 8px 16px; border-radius: 6px; }
.hero-banner-wrapper { margin: 28px 0; border-radius: 10px; overflow: hidden; position: relative; }
.banner-img-container { height: 240px; position: relative; }
.banner-img { width: 100%; height: 100%; object-fit: cover; }
.banner-overlay { position: absolute; top: 18px; left: 24px; }
.banner-pill { background: rgba(3, 105, 161, 0.92); color: #fff; padding: 8px 18px; border-radius: 6px; font-weight: 500; }
.features-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 28px; margin-bottom: 48px; }
.feature-card { background: #fff; border: 1px solid var(--border-color); border-radius: 6px; padding: 24px 20px; }
.menu-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 28px; margin-bottom: 50px; }
.food-card { background: #fff; border: 1px solid var(--border-color); border-radius: 6px; overflow: hidden; }
.food-image-wrapper { height: 200px; position: relative; }
.food-image { width: 100%; height: 100%; object-fit: cover; }
.food-content { padding: 20px; }
.hours-table { display: grid; grid-template-columns: repeat(7, 1fr); gap: 12px; margin-top: 24px; }
.hours-day-card { background: #f8fafc; border: 1px solid var(--border-color); border-radius: 6px; padding: 16px 8px; text-align: center; }
.hours-time.closed { color: var(--danger); font-weight: 700; }
.modal-overlay { position: fixed; inset: 0; background: rgba(15, 23, 42, 0.65); display: flex; align-items: center; justify-content: center; z-index: 100; }
.modal-card { background: #fff; border-radius: 10px; width: 100%; max-width: 520px; overflow: hidden; }
.calculation-box { background: #f0f9ff; border: 1px solid #bae6fd; border-radius: 6px; padding: 14px 18px; margin: 20px 0; display: flex; justify-content: space-between; align-items: center; }
.calc-total { font-size: 1.35rem; font-weight: 800; color: var(--primary); }
.btn-place-order { width: 100%; padding: 12px; background: var(--primary); color: #fff; border-radius: 6px; font-weight: 700; }
@media (max-width: 868px) { .features-grid, .hours-table { grid-template-columns: 1fr; } }
```

---

### 3.14 vite.config.js
**Purpose:** Configures Vite with the React plugin and sets up the development server proxy forwarding `/api` calls directly to the Express server on port 5000.

```javascript
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    proxy: {
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true
      }
    }
  }
});
```

---
\pagebreak

# 4. Database

### 4.1 MongoDB in Docker
The database runs inside an isolated Docker container configured for `restaurantDB`:

```bash
# 1. Pull the official MongoDB 7.0 image
docker pull mongo:7

# 2. Run MongoDB container on port 27017 with persistent volume
docker run -d --name restaurant-mongodb -p 27017:27017 -v restaurant-data:/data/db -e MONGO_INITDB_DATABASE=restaurantDB mongo:7

# 3. Connect interactively using mongosh
docker exec -it restaurant-mongodb mongosh restaurantDB
```

Alternatively, launch using Docker Compose:
```bash
docker compose up -d
```

---

### 4.2 Record Schema
The database `restaurantDB` defines three distinct collections:

#### Collection 1: `menu`
| Field | Type | Description |
| :--- | :--- | :--- |
| `_id` | ObjectId | Unique identifier generated by MongoDB |
| `name` | String | Dish title (e.g. "Broccoli Pie", "Eggplant Smoothie") |
| `description` | String | Short culinary description of the item |
| `price` | Number | Cost per unit (e.g. 12.99) |
| `image` | String | URL of dish photo |
| `category` | String | Main Dish, Beverage, Appetizer, Salad, Dessert |
| `isAvailable` | Boolean | Item availability flag (Default: true) |

#### Collection 2: `customers`
| Field | Type | Description |
| :--- | :--- | :--- |
| `_id` | ObjectId | Unique customer ID |
| `name` | String | Full name of customer |
| `mobileNumber` | String | 10-digit mobile number |
| `deliveryAddress` | String | Drop-off street address |
| `totalOrders` | Number | Lifetime orders count |
| `lastOrderDate` | Date | Timestamp of most recent order |

#### Collection 3: `orders`
| Field | Type | Description |
| :--- | :--- | :--- |
| `_id` | ObjectId | Unique order tracking ID |
| `customerName` | String | Customer name on invoice |
| `mobileNumber` | String | Contact mobile number |
| `foodItem` | String | Ordered dish title |
| `price` | Number | Unit price of food item |
| `quantity` | Number | Order unit count |
| `totalAmount` | Number | Auto-calculated: `price × quantity` |
| `deliveryAddress` | String | Delivery location |
| `status` | String | Confirmed, Preparing, Out for Delivery, Delivered |
| `orderDate` | Date | Order creation timestamp |

---

### 4.3 mongo_crud_operations.js
**Purpose:** Demonstrates complete CRUD operations on `restaurantDB` via `mongosh`.

```javascript
// Connect to database
db = db.getSiblingDB("restaurantDB");

// 1. CREATE (Insert)
db.menu.insertMany([
  { name: "Broccoli Pie", description: "A green pie with an earthy crust", price: 12.99, category: "Main Dish", isAvailable: true },
  { name: "Eggplant Smoothie", description: "A purple shake with an earthy quake", price: 5.99, category: "Beverage", isAvailable: true },
  { name: "Watermelon Sushi", description: "A red roll with atmospheric sweetness", price: 8.99, category: "Appetizer", isAvailable: true }
]);

db.customers.insertOne({
  name: "Alice Johnson",
  mobileNumber: "9876543210",
  deliveryAddress: "42 Greenfield Lane, Apt 3B, New Delhi",
  totalOrders: 1
});

db.orders.insertOne({
  customerName: "Alice Johnson",
  mobileNumber: "9876543210",
  foodItem: "Broccoli Pie",
  price: 12.99,
  quantity: 2,
  totalAmount: 25.98, // Computed: 12.99 * 2
  deliveryAddress: "42 Greenfield Lane, Apt 3B, New Delhi",
  status: "Confirmed",
  orderDate: new Date()
});

// 2. READ (Query)
print("--- All Menu Dishes ---");
db.menu.find().pretty();

print("--- Confirmed Orders ---");
db.orders.find({ status: "Confirmed" });

// 3. UPDATE
db.menu.updateOne({ name: "Broccoli Pie" }, { $set: { price: 13.50 } });
db.orders.updateOne({ customerName: "Alice Johnson" }, { $set: { status: "Delivered" } });
db.customers.updateOne({ mobileNumber: "9876543210" }, { $inc: { totalOrders: 1 } });

// 4. DELETE
db.orders.deleteOne({ status: "Cancelled" });
```

---
\pagebreak

# 5. Screenshot of Outputs

The following screenshots capture the live execution of the Restaurant MERN Application:

### Figure 5.1: Landing Page – Banner, About Us, Menu & Working Hours
![Figure 5.1: Landing page](C:/Users/Lenovo/.gemini/antigravity/scratch/restaurant-mern-app/docs/screenshots/fig_5_1_home.png)
*Figure 5.1: The What's Fare Fair landing page featuring the hero vegetable harvest banner, "Welcome to What's Fare Fair" overlay pill, and three feature sections (About Us, Menu, Working Hours).*

---

### Figure 5.2: Menu Page – Responsive Grid with Dishes & Order Now
![Figure 5.2: Menu page](C:/Users/Lenovo/.gemini/antigravity/scratch/restaurant-mern-app/docs/screenshots/fig_5_2_menu.png)
*Figure 5.2: Responsive Menu showing Broccoli Pie ($12.99), Eggplant Smoothie ($5.99), Watermelon Sushi ($8.99), category filter pills, and "Order Now" action buttons.*

---

### Figure 5.3: Working Hours Component – Daily Schedule & Open/Closed Status
![Figure 5.3: Working Hours](C:/Users/Lenovo/.gemini/antigravity/scratch/restaurant-mern-app/docs/screenshots/fig_5_3_hours.png)
*Figure 5.3: Dedicated Working Hours component displaying Monday (CLOSED), Tuesday–Saturday (Open: 11 Closed: 22), Sunday (Open: 12 Closed: 20), and dynamic Open/Closed badge.*

---

### Figure 5.4: Live Orders Tracking Page – Real-Time Customer Orders
![Figure 5.4: Live Orders](C:/Users/Lenovo/.gemini/antigravity/scratch/restaurant-mern-app/docs/screenshots/fig_5_4_orders.png)
*Figure 5.4: Live Orders Dashboard showing customer names, items, quantities, addresses, calculated totals, and interactive status update controls.*

---

### Figure 5.5: Database & CRUD Admin Page – Live Collection Inspector
![Figure 5.5: Database Admin](C:/Users/Lenovo/.gemini/antigravity/scratch/restaurant-mern-app/docs/screenshots/fig_5_5_admin.png)
*Figure 5.5: Database and CRUD management view displaying live document counts for menu, customers, and orders, along with registered customer records.*

---
\pagebreak

# 6. Conclusion

The **What's Fare Fair Restaurant MERN Application** successfully delivers a complete full-stack web application adhering to all requirements of the B.Tech CSIT 5th Semester syllabus (CSE 3395). 

The platform effectively integrates:
1. A component-driven React frontend demonstrating modern JSX, state management (`useState`, `useEffect`), props, controlled forms, and client-side routing.
2. A responsive user interface replicating the project reference screenshots (landing banner, three feature cards, menu cards, and working hours table).
3. A robust Node.js/Express REST API that automates pricing calculations (`Total Amount = Price × Quantity`) and enforces schema validation.
4. A Docker-containerized MongoDB database (`restaurantDB`) managing `menu`, `customers`, and `orders` with comprehensive CRUD operations.

### Future Enhancements
- Integration of online payment gateways (Stripe / Razorpay) for digital transactions.
- Implementation of WebSockets (Socket.io) for real-time kitchen-to-courier order status tracking.
- Role-based authentication (JWT) for customers and restaurant management staff.
- Interactive table reservation and booking module.
