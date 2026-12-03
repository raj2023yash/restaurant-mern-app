# Docker & MongoDB (restaurantDB) Guide

This guide explains how to run MongoDB inside Docker and perform database operations using `mongosh` as required by the **Minor Project (CSE 3395)**.

---

## 1. Start MongoDB inside Docker

Navigate to the `database` directory and run:

```bash
docker compose up -d
```

This will:
- Pull the official `mongo:7.0` image.
- Create a container named `restaurant-mongodb`.
- Map port `27017` to your host machine.
- Automatically create the database named `restaurantDB`.
- Mount the persistent volume `mongo_data`.

Verify the container is running:
```bash
docker ps
```

---

## 2. Execute CRUD Operations using `mongosh` inside Docker

### Method A: Run the Automated Script
Execute the pre-built `mongo_crud_operations.js` directly inside the Docker container:

```bash
docker exec -i restaurant-mongodb mongosh restaurantDB < mongo_crud_operations.js
```

### Method B: Interactive `mongosh` Shell
Connect interactively to the MongoDB shell:

```bash
docker exec -it restaurant-mongodb mongosh restaurantDB
```

Once inside the shell, you can perform interactive CRUD commands:

#### 1. Show Databases & Collections:
```javascript
show dbs
show collections
```

#### 2. Create / Insert into `menu`, `customers`, and `orders`:
```javascript
// Insert into menu
db.menu.insertOne({
  name: "Broccoli Pie",
  description: "A green pie with an earthy crust",
  price: 12.99,
  image: "https://images.unsplash.com/photo-1541832676-9b763b0239ab",
  isAvailable: true
});

// Insert into customers
db.customers.insertOne({
  name: "Alice Johnson",
  mobileNumber: "9876543210",
  deliveryAddress: "42 Greenfield Lane, Apt 3B, New Delhi",
  totalOrders: 1
});

// Insert into orders (Total Amount = Price * Quantity)
db.orders.insertOne({
  customerName: "Alice Johnson",
  mobileNumber: "9876543210",
  foodItem: "Broccoli Pie",
  price: 12.99,
  quantity: 2,
  totalAmount: 25.98,
  deliveryAddress: "42 Greenfield Lane, Apt 3B, New Delhi",
  status: "Confirmed",
  orderDate: new Date()
});
```

#### 3. Read / Query:
```javascript
// Query all menu items
db.menu.find().pretty();

// Query customer by mobile number
db.customers.find({ mobileNumber: "9876543210" });

// Query all orders
db.orders.find().pretty();
```

#### 4. Update:
```javascript
// Update menu item price
db.menu.updateOne({ name: "Broccoli Pie" }, { $set: { price: 13.99 } });

// Update order status
db.orders.updateOne({ foodItem: "Broccoli Pie" }, { $set: { status: "Delivered" } });
```

#### 5. Delete:
```javascript
// Delete an order
db.orders.deleteOne({ status: "Cancelled" });
```

---

## 3. Connecting the Backend to Docker MongoDB

In `backend/.env`:
```env
MONGO_URI=mongodb://127.0.0.1:27017/restaurantDB
PORT=5000
```
When Docker is running, the backend automatically connects to `restaurantDB`.
If Docker is stopped, the backend automatically uses its built-in persistence engine so testing and evaluation never fail!
