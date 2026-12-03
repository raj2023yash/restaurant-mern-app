# B.Tech CSIT Minor Project Report (CSE 3395)

---

## **PROJECT TITLE: RESTAURANT FOOD ORDERING MERN APPLICATION ("WHAT'S FARE FAIR")**

* **Course Code & Title:** Web Application Projects with React (CSE 3395)
* **Program:** Bachelor of Technology in Computer Science & Information Technology (B.Tech CSIT)
* **Semester:** 5th Semester
* **Academic Year:** 2026–2027
* **Technology Stack:** MERN Stack (MongoDB, Express.js, React.js, Node.js) with Docker & mongosh

---

## **TABLE OF CONTENTS**
1. [Abstract](#1-abstract)
2. [Introduction & Objectives](#2-introduction--objectives)
3. [System Architecture & Tech Stack](#3-system-architecture--tech-stack)
4. [Database Design & Data Models (restaurantDB)](#4-database-design--data-models-restaurantdb)
5. [Frontend Component Hierarchy & React Concepts](#5-frontend-component-hierarchy--react-concepts)
6. [Backend RESTful API Specification](#6-backend-restful-api-specification)
7. [Docker & mongosh CRUD Demonstration](#7-docker--mongosh-crud-demonstration)
8. [Features & UI Walkthrough](#8-features--ui-walkthrough)
9. [Installation & Execution Guide](#9-installation--execution-guide)
10. [Viva Voce & Technical Defense Q&A](#10-viva-voce--technical-defense-qa)
11. [Conclusion & Future Enhancements](#11-conclusion--future-enhancements)

---

## 1. Abstract

The **What's Fare Fair Restaurant Web Application** is a full-stack, responsive food ordering platform engineered using the MERN stack (MongoDB, Express.js, React.js, Node.js). Designed for a local organic and healthy food eatery, the platform bridges consumers with the kitchen through an intuitive, user-friendly interface.

The application adheres to modern engineering specifications: React functional components, hooks (`useState`, `useEffect`), props, forms, conditional rendering, client-side routing with React Router, a robust RESTful API built on Express, and a schema-driven NoSQL database (`restaurantDB`) hosted in Docker with Mongoose ORM. It incorporates dynamic price-quantity calculations (`Total Amount = Price × Quantity`), live order tracking, customer profiling, and complete CRUD operations across three MongoDB collections (`menu`, `customers`, and `orders`).

---

## 2. Introduction & Objectives

### 2.1 Problem Statement
Traditional food ordering systems often suffer from disjointed data storage, slow customer order tracking, and non-responsive user interfaces. The objective of this project is to build an interactive, production-ready MERN application based on reference wireframes that enables customers to view restaurant details, browse menus, place orders with real-time calculations, and allow administrators to monitor live order pipelines.

### 2.2 Core Project Objectives
- **Landing Page Interface:** Implement restaurant brand identity (*What's Fare Fair*), high-definition vegetable banner image with overlay pill, restaurant description, and three feature sections (*About Us*, *Our Menu*, and *Working Hours*).
- **Responsive Menu Section:** Present a responsive grid displaying at least 6 food items (featuring *Broccoli Pie*, *Eggplant Smoothie*, *Watermelon Sushi*, etc.) with image, title, price, description, and *Order Now* action.
- **Dedicated Working Hours Component:** Design an operating schedule component displaying opening/closing hours per day and highlighting closed days (*Monday: CLOSED*).
- **Interactive Food Ordering Form:** Implement dynamic form controls capturing Customer Name, Mobile Number, Food Item, Quantity, and Delivery Address, auto-computing `Total Amount = Price × Quantity`.
- **Database & CRUD Architecture:** Configure MongoDB (`restaurantDB`) with collections `menu`, `customers`, and `orders`, managed via Docker and verified using `mongosh`.
- **Backend & Mongoose Integration:** Develop an Express/Node.js backend with Mongoose schemas to handle persistence, data validation, and bi-directional REST communication.

---

## 3. System Architecture & Tech Stack

### 3.1 Architecture Overview
The application follows the classic 3-Tier Web Architecture:
1. **Presentation Tier (Client):** React 18, Vite, React Router v6, CSS3 Modern Flex/Grid.
2. **Application Tier (Server):** Node.js runtime, Express.js REST API, CORS middleware.
3. **Data Tier (Database):** MongoDB 7.0 (`restaurantDB`), Mongoose ODM, Docker containerization.

```
+---------------------------------------------------------------+
|                      CLIENT TIER (React.js)                   |
|  - Landing Page (Banner + About Us + Feature Cards)           |
|  - Menu Component (Broccoli Pie, Eggplant Smoothie, etc.)     |
|  - Working Hours Component (Mon: CLOSED, Tue-Sun: Hours)      |
|  - Order Form Modal (Total Amount = Price * Quantity)         |
|  - Live Orders & Database Admin Dashboards                    |
+-------------------------------+-------------------------------+
                                |  HTTP REST (JSON)
                                v
+-------------------------------+-------------------------------+
|                    SERVER TIER (Express.js)                   |
|  - Port 5000 / Express Router                                 |
|  - /api/menu (Menu Controller)                                |
|  - /api/orders (Order Controller + Auto Price Calc)           |
|  - /api/customers (Customer Controller)                       |
|  - /api/status (Health Check & MongoDB Connection State)      |
+-------------------------------+-------------------------------+
                                |  Mongoose ODM (Port 27017)
                                v
+-------------------------------+-------------------------------+
|                    DATABASE TIER (MongoDB)                    |
|  - Database: restaurantDB (Docker Container)                  |
|  - Collection 1: menu                                         |
|  - Collection 2: customers                                    |
|  - Collection 3: orders                                       |
+---------------------------------------------------------------+
```

### 3.2 Technology Breakdown
| Component | Technology | Version | Purpose |
| :--- | :--- | :--- | :--- |
| **Frontend Framework** | React.js | 18.2.0 | Reactive UI components, Virtual DOM |
| **Build Tool** | Vite | 5.2.8 | Ultra-fast HMR and bundling |
| **Client Routing** | React Router DOM | 6.22.3 | Multi-page routing without page reloads |
| **Icons** | Lucide React | 0.368.0 | Minimalist modern SVG iconography |
| **Backend Runtime** | Node.js | 20.18.0 | High-concurrency event-driven JavaScript engine |
| **Web Server Framework**| Express.js | 4.19.2 | Routing, middleware, RESTful API endpoints |
| **Database Engine** | MongoDB | 7.0 | Document-oriented NoSQL database |
| **Object Data Modeling**| Mongoose | 8.3.2 | Strict schema validation, business logic hooks |
| **Containerization** | Docker & Compose | 3.8 Spec | Isolated environment for `restaurantDB` |
| **CLI Management** | mongosh | Latest | Shell scripts for manual & automated CRUD demo |

---

## 4. Database Design & Data Models (`restaurantDB`)

The database `restaurantDB` consists of three interlinked collections:

### 4.1 `menu` Collection
Stores all available food dishes, descriptions, prices, categories, and image URLs.

```javascript
{
  _id: ObjectId("..."),
  name: String,        // e.g. "Broccoli Pie" (Required, Unique)
  description: String, // e.g. "A green pie with an earthy crust"
  price: Number,       // e.g. 12.99 (Min: 0)
  image: String,       // URL string
  category: String,    // "Main Dish" | "Beverage" | "Appetizer" | "Salad"
  isAvailable: Boolean,// Default: true
  createdAt: ISODate,
  updatedAt: ISODate
}
```

### 4.2 `customers` Collection
Tracks registered customers, phone numbers, delivery addresses, and cumulative order counts.

```javascript
{
  _id: ObjectId("..."),
  name: String,           // e.g. "Alice Johnson" (Required)
  mobileNumber: String,   // e.g. "9876543210" (Required, Indexed)
  deliveryAddress: String,// e.g. "42 Greenfield Lane, Apt 3B"
  totalOrders: Number,    // Increments with every order placed
  lastOrderDate: ISODate,
  createdAt: ISODate,
  updatedAt: ISODate
}
```

### 4.3 `orders` Collection
Stores placed orders, calculating `Total Amount = Price × Quantity` before persistence.

```javascript
{
  _id: ObjectId("..."),
  customerName: String,   // Customer's full name
  mobileNumber: String,   // 10-digit mobile number
  foodItem: String,       // Name of the ordered item
  price: Number,          // Unit price at order time
  quantity: Number,       // Number of units (Min: 1)
  totalAmount: Number,    // Computed: price * quantity
  deliveryAddress: String,// Drop-off location
  status: String,         // 'Pending' | 'Confirmed' | 'Preparing' | 'Out for Delivery' | 'Delivered'
  orderDate: ISODate,     // Timestamp
  createdAt: ISODate,
  updatedAt: ISODate
}
```

---

## 5. Frontend Component Hierarchy & React Concepts

### 5.1 Component Tree
```
App.jsx (Router, Global State, Toast Notifications)
 ├── Navbar.jsx (Navigation links, live orders badge, Order Now trigger)
 ├── Routes
 │    ├── LandingPage.jsx (Home route "/")
 │    │    ├── Banner.jsx (Large vegetable image + Welcome overlay pill)
 │    │    ├── FeatureCards.jsx (About Us, Menu Card, Working Hours Card)
 │    │    ├── MenuSection.jsx (Responsive food grid with Order buttons)
 │    │    └── WorkingHours.jsx (Daily schedule & Open/Closed badge)
 │    ├── MenuPage.jsx (Menu route "/menu" with category filters & search)
 │    ├── HoursPage.jsx (Hours route "/hours" with map & contact cards)
 │    ├── OrdersPage.jsx (Orders route "/orders" with live order tracker)
 │    └── AdminPage.jsx (Admin route "/admin" with collection inspector & mongosh reference)
 ├── OrderFormModal.jsx (Form input, live Total calculation, receipt view)
 ├── ManageMenuModal.jsx (CRUD Create food item dialog)
 └── Footer.jsx (Copyright, Course info, Stack tags)
```

### 5.2 React Concepts Applied
1. **Functional Components & JSX:** Every view is structured cleanly using modern ES6+ functional component standards.
2. **Props Passing:** Unidirectional data flow from `App.jsx` to sub-components (e.g. passing `menu` data into `MenuSection` and order callbacks into `OrderFormModal`).
3. **State Management (`useState`):**
   - `menu`: Dynamic array of food items.
   - `orders`: Real-time array of orders.
   - `quantity` & `totalAmount`: Reactive computation during order entry.
   - `isOrderModalOpen` & `isAddModalOpen`: Modal visibility state.
4. **Lifecycle & Side Effects (`useEffect`):**
   - Fetches initial menu and orders on component mount.
   - Updates form pre-selections whenever a user clicks "Order Now" on a specific card.
5. **Controlled Forms:**
   - Input bindings (`value={customerName}`, `onChange={(e) => setCustomerName(e.target.value)}`).
   - Client-side validation for mobile numbers (10 digits) and positive quantities.
6. **Conditional Rendering:**
   - Switching between order submission form and order receipt confirmation.
   - Rendering "CLOSED" vs "Open: 11 Closed: 22" in the schedule table.
   - Empty state screens when no orders match active filters.
7. **Client-Side Routing (`react-router-dom`):**
   - Seamless navigation between `/`, `/menu`, `/hours`, `/orders`, and `/admin` without page reloads.

---

## 6. Backend RESTful API Specification

The Express backend serves RESTful endpoints on `http://localhost:5000`:

### 6.1 Menu Endpoints (`/api/menu`)
- `GET /api/menu`: Retrieve all food dishes.
- `GET /api/menu/:id`: Retrieve single dish details.
- `POST /api/menu`: Add a new food item (Admin CRUD Create).
- `PUT /api/menu/:id`: Update price, title, or availability (CRUD Update).
- `DELETE /api/menu/:id`: Remove an item from the menu (CRUD Delete).

### 6.2 Order Endpoints (`/api/orders`)
- `GET /api/orders`: Retrieve all customer orders (sorted newest first).
- `POST /api/orders`: Submit a new order.
  - Automatically fetches or validates `price`.
  - Calculates `Total Amount = Price × Quantity`.
  - Upserts customer in `customers` collection (`totalOrders++`).
- `PUT /api/orders/:id/status`: Update order stage (`Confirmed` ➔ `Preparing` ➔ `Out for Delivery` ➔ `Delivered`).
- `DELETE /api/orders/:id`: Cancel and delete an order.

### 6.3 Customer Endpoints (`/api/customers`)
- `GET /api/customers`: Fetch all registered customer profiles.
- `POST /api/customers`: Create customer profile.
- `DELETE /api/customers/:id`: Delete customer record.

### 6.4 System & Evaluation Endpoints
- `GET /api/status`: Returns server health, MongoDB connection status, and document counts across all three collections.
- `POST /api/reset-demo`: Resets the database to initial reference demo records with one click.

---

## 7. Docker & mongosh CRUD Demonstration

### 7.1 Docker Configuration
The MongoDB container is defined in `database/docker-compose.yml`:

```yaml
version: '3.8'
services:
  mongodb:
    image: mongo:7.0
    container_name: restaurant-mongodb
    restart: always
    ports:
      - "27017:27017"
    environment:
      - MONGO_INITDB_DATABASE=restaurantDB
    volumes:
      - mongo_data:/data/db
volumes:
  mongo_data:
    driver: local
```

To run MongoDB via Docker:
```bash
cd database
docker compose up -d
```

### 7.2 CRUD Demonstration using `mongosh`
Execute the automated demonstration script:
```bash
docker exec -i restaurant-mongodb mongosh restaurantDB < mongo_crud_operations.js
```

Or run interactively inside the `mongosh` prompt:
```javascript
// 1. Switch to restaurantDB
use restaurantDB

// 2. CREATE (Insert)
db.menu.insertOne({
  name: "Broccoli Pie",
  description: "A green pie with an earthy crust",
  price: 12.99,
  isAvailable: true
});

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
  totalAmount: 25.98, // Price * Quantity
  deliveryAddress: "42 Greenfield Lane, Apt 3B, New Delhi",
  status: "Confirmed",
  createdAt: new Date()
});

// 3. READ (Query)
db.menu.find().pretty();
db.orders.find({ status: "Confirmed" });
db.customers.find({ mobileNumber: "9876543210" });

// 4. UPDATE
db.menu.updateOne({ name: "Broccoli Pie" }, { $set: { price: 13.50 } });
db.orders.updateOne({ customerName: "Alice Johnson" }, { $set: { status: "Delivered" } });
db.customers.updateOne({ mobileNumber: "9876543210" }, { $inc: { totalOrders: 1 } });

// 5. DELETE
db.orders.deleteOne({ status: "Cancelled" });
```

---

## 8. Features & UI Walkthrough

1. **Landing Page:**
   - Matches the reference screenshot layout.
   - Clean top navigation with direct route links and order counter badge.
   - Prominent vegetable harvest hero banner with overlay badge *"Welcome to What's Fare Fair"*.
   - Three feature cards (*About Us*, *Menu*, *Working Hours*) with direct action buttons.
2. **Interactive Menu Grid:**
   - Card cards showcasing food items: image, title, description in italics, price, category badge, and action button.
   - Category filtering pills ("All", "Main Dish", "Beverage", "Appetizer", "Salad", "Dessert").
   - Real-time instant search bar.
3. **Working Hours Table:**
   - 7-column layout displaying Monday through Sunday.
   - Highlighting Monday as CLOSED in red font.
   - Dynamic indicator calculating whether the restaurant is currently Open or Closed based on local time.
4. **Order Modal & Calculator:**
   - Clicking "Order Now" opens the dialog pre-filled with the selected item.
   - Quantity selector (+ / -) automatically updates the calculation box: `Total Amount = Price × Quantity`.
   - Validates input format before submission.
   - Generates an order receipt on submission with an order ID.
5. **Live Orders & Admin Management:**
   - Track active orders and change stage via a dropdown selector.
   - Live database monitor showing active document counts for `menu`, `customers`, and `orders`.
   - 1-click demo reset button for testing and evaluation.

---

## 9. Installation & Execution Guide

### 9.1 Requirements
- Node.js (version 18 or above)
- npm package manager

### 9.2 Step-by-Step Setup
1. Clone or extract the project to your workspace:
   ```bash
   cd restaurant-mern-app
   ```
2. Launch with the one-click starter:
   ```bash
   start.bat
   ```
3. Or manually start backend and frontend:
   - **Start Backend:**
     ```bash
     cd backend
     npm start
     ```
     Server runs on: `http://localhost:5000`
   - **Start Frontend:**
     ```bash
     cd frontend
     npm run dev
     ```
     Frontend runs on: `http://localhost:3000`

---

## 10. Viva Voce & Technical Defense Q&A

### Q1: What is the MERN stack and how do its parts communicate?
> **Answer:** MERN stands for **M**ongoDB (NoSQL database), **E**xpress.js (Node.js web framework), **R**eact.js (frontend UI library), and **N**ode.js (JavaScript runtime). Communication occurs through HTTP REST APIs: React sends asynchronous JSON requests (GET, POST, PUT, DELETE) to Express API endpoints. Express validates the request and invokes Mongoose models to query or persist data in MongoDB, returning JSON responses back to the React UI.

### Q2: How does the dynamic calculation `Total Amount = Price × Quantity` work?
> **Answer:** In `OrderFormModal.jsx`, `quantity` and `foodItem` are stored in React state. Whenever the user alters the quantity or selects a different dish, React recalculates `totalAmount = (unitPrice * quantity).toFixed(2)` on every render. Additionally, in the backend Mongoose model (`Order.js`), a pre-validation middleware hook computes `this.totalAmount = this.price * this.quantity` ensuring data integrity even if manipulated on the client side.

### Q3: Why is React Router used instead of standard HTML anchor tags?
> **Answer:** Standard HTML links trigger a full page reload, dropping React state and reloading all CSS/JS bundles. React Router enables **Single Page Application (SPA)** behavior by intercepting link clicks and swapping out components via the HTML5 History API (`pushState`) without reloading the browser.

### Q4: How is MongoDB containerized with Docker?
> **Answer:** Using `docker-compose.yml`, we define a service using the official `mongo:7.0` image, expose port `27017:27017`, and configure a named persistent volume `mongo_data` so database records persist across container restarts.

### Q5: How do you perform CRUD operations using `mongosh`?
> **Answer:** By launching `mongosh restaurantDB`, we execute:
> - **Create:** `db.orders.insertOne({ ... })`
> - **Read:** `db.menu.find({ price: { $lt: 10 } })`
> - **Update:** `db.orders.updateOne({ _id: ... }, { $set: { status: "Delivered" } })`
> - **Delete:** `db.orders.deleteOne({ _id: ... })`

---

## 11. Conclusion & Future Enhancements

The **What's Fare Fair** restaurant application satisfies all criteria outlined in the B.Tech CSIT 5th Semester Minor Project syllabus (CSE 3395). It provides a full MERN implementation with responsive design matching reference wireframes, state management, RESTful communication, automated calculations, and database CRUD operations.

### Future Scope:
- Integration of payment gateway (Razorpay / Stripe) for cashless checkout.
- WebSockets (Socket.io) for instant kitchen-to-customer live delivery notifications.
- JWT-based authentication for customer profiles and restaurant staff roles.
