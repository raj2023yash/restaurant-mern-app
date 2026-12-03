# What's Fare Fair - Restaurant Food Ordering Web Application (MERN Stack)

**Course:** Web Application Projects with React (CSE 3395)  
**Program:** B.Tech CSIT – 5th Semester  
**Academic Year:** 2026–2027  
**Topic:** Minor Project – Restaurant MERN Application  

---

## 📖 Project Overview

**What's Fare Fair** is a complete, interactive full-stack food ordering web application built using the **MERN stack** (MongoDB, Express.js, React.js, Node.js) and styled precisely after the provided minor project specification and reference screenshots.

### Key Requirements Implemented:
1. **Landing Page:**
   - Restaurant Name: **What's Fare Fair**
   - Large food/vegetable banner image with overlay pill: *"Welcome to What's Fare Fair"*
   - Short description of the restaurant focused on healthy, community-driven food
   - Three feature sections: **About Us**, **Our Menu** (with "View Menu" button), and **Working Hours** (with "View Hours" button)
2. **Responsive Menu Section:**
   - Displays 8 gourmet healthy food items (exceeding the 6 item requirement) including exact items from the screenshot:
     - **Broccoli Pie** ($12.99) – *"A green pie with an earthy crust"*
     - **Eggplant Smoothie** ($5.99) – *"A purple shake with an earthy quake"*
     - **Watermelon Sushi** ($8.99) – *"A red roll with atmospheric sweetness"*
     - Plus Avocado Lime Pasta, Roasted Beetroot Salad, Wild Truffle Risotto, etc.
   - Each food item card contains: Food name, description, price, food image, and an **Order Now** button.
3. **Dedicated Working Hours Component:**
   - Header: **Our Hours**
   - Clean tabular layout matching the screenshot:
     - `MONDAY`: CLOSED
     - `TUESDAY`: Open: 11 | Closed: 22
     - `WEDNESDAY`: Open: 11 | Closed: 22
     - `THURSDAY`: Open: 11 | Closed: 22
     - `FRIDAY`: Open: 11 | Closed: 22
     - `SATURDAY`: Open: 11 | Closed: 22
     - `SUNDAY`: Open: 12 | Closed: 20
   - Live dynamic indicator showing whether the restaurant is currently Open or Closed!
4. **Food Ordering Interface:**
   - Modal form triggered when clicking "Order Now" on any dish or navbar.
   - Accepts:
     - **Customer Name**
     - **Mobile Number**
     - **Food Item** (preselected or selectable)
     - **Quantity** (with increment/decrement buttons)
     - **Delivery Address**
   - **Real-Time Calculation:** `Total Amount = Price × Quantity`
   - **Place Order** button submitting to the backend, saving to MongoDB, updating the customer record, and presenting an interactive confirmation receipt.
5. **MongoDB Database (`restaurantDB`) & Collections:**
   - Database name: `restaurantDB`
   - Three collections: `menu`, `customers`, `orders`
   - Full CRUD operations demonstrated in code, API, and dedicated `mongosh` scripts.
   - Docker support via `docker-compose.yml`.
   - Built-in zero-config persistent storage fallback so the application works seamlessly even if Docker is not started.
6. **Node.js / Express Backend with Mongoose:**
   - REST API endpoints for Menu, Customers, Orders, and Database Status.
   - Connects React frontend with MongoDB for placing and fetching customer orders.

---

## 🏗️ Project Architecture

```
restaurant-mern-app/
├── backend/
│   ├── config/
│   │   └── db.js                 # Mongoose connection & fallback storage manager
│   ├── controllers/
│   │   ├── menuController.js     # CRUD for menu collection
│   │   ├── customerController.js # CRUD for customers collection
│   │   └── orderController.js    # CRUD for orders collection (Price * Qty calculation)
│   ├── models/
│   │   ├── MenuItem.js           # Mongoose Schema: menu collection
│   │   ├── Customer.js           # Mongoose Schema: customers collection
│   │   └── Order.js              # Mongoose Schema: orders collection
│   ├── routes/
│   │   ├── menuRoutes.js         # /api/menu
│   │   ├── customerRoutes.js     # /api/customers
│   │   └── orderRoutes.js        # /api/orders
│   ├── seed/
│   │   └── seedData.js           # Reference food items & demo data
│   ├── server.js                 # Express server & CORS configuration
│   ├── package.json
│   └── .env
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Banner.jsx        # Reference Screenshot 1: Banner & Welcome pill
│   │   │   ├── FeatureCards.jsx  # Reference Screenshot 1: About Us, Menu, Hours
│   │   │   ├── MenuSection.jsx   # Reference Screenshot 2: Responsive Menu cards
│   │   │   ├── WorkingHours.jsx  # Reference Screenshot 2: Our Hours table
│   │   │   ├── Navbar.jsx        # Responsive navigation with live order badge
│   │   │   ├── OrderFormModal.jsx# Order form with Price * Quantity calculator
│   │   │   ├── ManageMenuModal.jsx# Real-time menu dish addition
│   │   │   └── Footer.jsx
│   │   ├── pages/
│   │   │   ├── LandingPage.jsx   # Main landing page
│   │   │   ├── MenuPage.jsx      # Dedicated menu page with category filters
│   │   │   ├── HoursPage.jsx     # Operating hours & location details
│   │   │   ├── OrdersPage.jsx    # Live customer orders dashboard
│   │   │   └── AdminPage.jsx     # Database status, customer list & mongosh cheatsheet
│   │   ├── services/
│   │   │   └── api.js            # Frontend API client
│   │   ├── App.jsx               # React Router & state management
│   │   ├── main.jsx
│   │   └── index.css             # Polished CSS styles matching reference UI
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
├── database/
│   ├── docker-compose.yml        # Docker configuration for MongoDB container
│   ├── mongo_crud_operations.js  # Automated mongosh script demonstrating all CRUD ops
│   └── README_DOCKER_MONGOSH.md  # Step-by-step Docker and mongosh guide
├── start.bat                     # One-click Windows starter script
└── README.md
```

---

## 🚀 Running the Project

### Prerequisites
- Node.js (v18+) and npm

### Quick Start (One-Click)
Double-click `start.bat` in the root folder, or start each service in separate terminals:

#### Terminal 1: Backend
```bash
cd backend
npm start
```
*Backend runs on:* `http://localhost:5000`

#### Terminal 2: Frontend
```bash
cd frontend
npm run dev
```
*Frontend runs on:* `http://localhost:3000`

---

## 🐳 Docker & mongosh Setup (Optional / Evaluation)

To run MongoDB inside Docker:

```bash
cd database
docker compose up -d
```

### Running CRUD Operations with `mongosh`:
```bash
docker exec -i restaurant-mongodb mongosh restaurantDB < mongo_crud_operations.js
```

### Interactive `mongosh` Shell:
```bash
docker exec -it restaurant-mongodb mongosh restaurantDB
```
Inside `mongosh`:
```javascript
// 1. View menu items
db.menu.find().pretty()

// 2. View all customer orders
db.orders.find().pretty()

// 3. View customers
db.customers.find().pretty()

// 4. Update an order
db.orders.updateOne({ customerName: "Alice Johnson" }, { $set: { status: "Delivered" } })

// 5. Delete an order
db.orders.deleteOne({ status: "Cancelled" })
```

---

## 🔌 API Endpoints Summary

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/menu` | Fetch all menu dishes |
| `POST` | `/api/menu` | Add a new dish to the menu (CRUD Create) |
| `PUT` | `/api/menu/:id` | Update an existing dish (CRUD Update) |
| `DELETE` | `/api/menu/:id` | Delete a dish (CRUD Delete) |
| `GET` | `/api/orders` | Fetch all customer orders |
| `POST` | `/api/orders` | Place a customer order (`Price × Qty` calculated) |
| `PUT` | `/api/orders/:id/status` | Update order status (Pending, Confirmed, Preparing, etc.) |
| `DELETE` | `/api/orders/:id` | Cancel/Delete an order (CRUD Delete) |
| `GET` | `/api/customers` | Fetch all customer records |
| `GET` | `/api/status` | Get live MongoDB health status & collection counts |
| `POST` | `/api/reset-demo` | Reset database to initial demo state |

---

## 💡 React Features Demonstrated
- **Functional Components & JSX:** All components are modular functional components with clean JSX syntax.
- **Props:** Passing callbacks, dish objects, and order items between parent and child components.
- **useState:** Managing modal visibility, form values, quantity stepper, filters, and feedback toasts.
- **useEffect:** Fetching menu items and orders on component mount.
- **Forms & Validation:** Controlled input form for order placement and adding menu items with field validation.
- **Conditional Rendering:** Modal rendering, order status badges, open/closed hours badge, empty state messages, and confirmation receipts.
- **React Router:** Multi-page routing (`/`, `/menu`, `/hours`, `/orders`, `/admin`).
