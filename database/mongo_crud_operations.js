/**
 * Minor Project: Restaurant MERN Application
 * Database: food
 * Collections: menu_data, customers, orders
 * Demonstrates complete CRUD Operations via mongosh
 */

// Switch to food database
db = db.getSiblingDB("food");
print("\n=======================================================");
print("=== Welcome to food database mongosh CRUD Demonstration ===");
print("=======================================================\n");

// -------------------------------------------------------------------
// 1. CREATE COLLECTIONS
// -------------------------------------------------------------------
print(">>> [STEP 1] Creating Collections: menu_data, customers, orders...");
db.createCollection("menu_data");
db.createCollection("customers");
db.createCollection("orders");
print("Collections created successfully: " + db.getCollectionNames().join(", "));

// Clear collections for clean demo run
db.menu_data.deleteMany({});
db.customers.deleteMany({});
db.orders.deleteMany({});

// -------------------------------------------------------------------
// 2. CREATE (INSERT) OPERATIONS
// -------------------------------------------------------------------
print("\n>>> [STEP 2] DEMONSTRATING CREATE (INSERT) OPERATIONS...");

// Insert menu items into menu_data
const insertMenuResult = db.menu_data.insertMany([
  {
    name: "Broccoli Pie",
    description: "A green pie with an earthy crust",
    price: 12.99,
    image: "https://images.unsplash.com/photo-1541832676-9b763b0239ab?auto=format&fit=crop&w=600&q=80",
    category: "Main Dish",
    isAvailable: true,
    createdAt: new Date()
  },
  {
    name: "Eggplant Smoothie",
    description: "A purple shake with an earthy quake",
    price: 5.99,
    image: "https://images.unsplash.com/photo-1553530666-ba11a7da3888?auto=format&fit=crop&w=600&q=80",
    category: "Beverage",
    isAvailable: true,
    createdAt: new Date()
  },
  {
    name: "Watermelon Sushi",
    description: "A red roll with atmospheric sweetness",
    price: 8.99,
    image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=600&q=80",
    category: "Appetizer",
    isAvailable: true,
    createdAt: new Date()
  },
  {
    name: "Avocado Lime Pasta",
    description: "Silky cilantro avocado cream over house-made durum fettuccine",
    price: 14.50,
    category: "Main Dish",
    isAvailable: true,
    createdAt: new Date()
  },
  {
    name: "Roasted Beetroot Salad",
    description: "Golden beets, fresh baby arugula, candied pecans, and citrus vinaigrette",
    price: 10.25,
    category: "Salad",
    isAvailable: true,
    createdAt: new Date()
  },
  {
    name: "Wild Truffle Risotto",
    description: "Creamy Arborio rice with sauteed forest mushrooms and white truffle drizzle",
    price: 16.75,
    category: "Main Dish",
    isAvailable: true,
    createdAt: new Date()
  },
  {
    name: "Tempura Test Dish", // Will be used for DELETE demo
    description: "Temporary tasting dish for deletion demonstration",
    price: 4.50,
    category: "Sides",
    isAvailable: false,
    createdAt: new Date()
  }
]);
print("Inserted " + Object.keys(insertMenuResult.insertedIds).length + " menu documents into db.menu.");

// Insert customer documents
const insertCustResult = db.customers.insertMany([
  {
    name: "Alice Johnson",
    mobileNumber: "9876543210",
    deliveryAddress: "42 Greenfield Lane, Apt 3B, New Delhi",
    totalOrders: 2,
    createdAt: new Date()
  },
  {
    name: "David Smith",
    mobileNumber: "9123456780",
    deliveryAddress: "15 Park Boulevard, Suite 102, Mumbai",
    totalOrders: 1,
    createdAt: new Date()
  }
]);
print("Inserted " + Object.keys(insertCustResult.insertedIds).length + " customer documents into db.customers.");

// Insert orders
const insertOrderResult = db.orders.insertMany([
  {
    customerName: "Alice Johnson",
    mobileNumber: "9876543210",
    foodItem: "Broccoli Pie",
    price: 12.99,
    quantity: 2,
    totalAmount: 25.98, // Price * Quantity
    deliveryAddress: "42 Greenfield Lane, Apt 3B, New Delhi",
    status: "Delivered",
    createdAt: new Date()
  },
  {
    customerName: "David Smith",
    mobileNumber: "9123456780",
    foodItem: "Eggplant Smoothie",
    price: 5.99,
    quantity: 1,
    totalAmount: 5.99, // Price * Quantity
    deliveryAddress: "15 Park Boulevard, Suite 102, Mumbai",
    status: "Confirmed",
    createdAt: new Date()
  },
  {
    customerName: "Test User",
    mobileNumber: "0000000000",
    foodItem: "Tempura Test Dish",
    price: 4.50,
    quantity: 1,
    totalAmount: 4.50,
    deliveryAddress: "Draft address",
    status: "Cancelled",
    createdAt: new Date()
  }
]);
print("Inserted " + Object.keys(insertOrderResult.insertedIds).length + " order documents into db.orders.");

// -------------------------------------------------------------------
// 3. READ (FIND) OPERATIONS
// -------------------------------------------------------------------
print("\n>>> [STEP 3] DEMONSTRATING READ (QUERY) OPERATIONS...");

print("\n--- Finding all items in db.menu_data ---");
db.menu_data.find({}, { name: 1, price: 1, category: 1, _id: 0 }).forEach(printjson);

print("\n--- Finding menu items under $10 (price < 10) ---");
db.menu_data.find({ price: { $lt: 10 } }, { name: 1, price: 1 }).forEach(printjson);

print("\n--- Finding customer with mobile '9876543210' ---");
printjson(db.customers.findOne({ mobileNumber: "9876543210" }));

print("\n--- Finding active confirmed orders ---");
db.orders.find({ status: "Confirmed" }, { customerName: 1, foodItem: 1, quantity: 1, totalAmount: 1, status: 1 }).forEach(printjson);

// -------------------------------------------------------------------
// 4. UPDATE OPERATIONS
// -------------------------------------------------------------------
print("\n>>> [STEP 4] DEMONSTRATING UPDATE OPERATIONS...");

print("\n--- Updating price of 'Broccoli Pie' from $12.99 to $13.50 ---");
const updateMenuRes = db.menu_data.updateOne(
  { name: "Broccoli Pie" },
  { $set: { price: 13.50, updatedAt: new Date() } }
);
print("Matched: " + updateMenuRes.matchedCount + ", Modified: " + updateMenuRes.modifiedCount);

print("\n--- Updating David Smith's order status from 'Confirmed' to 'Preparing' ---");
const updateOrderRes = db.orders.updateOne(
  { customerName: "David Smith", status: "Confirmed" },
  { $set: { status: "Preparing", updatedAt: new Date() } }
);
print("Matched: " + updateOrderRes.matchedCount + ", Modified: " + updateOrderRes.modifiedCount);

print("\n--- Incrementing totalOrders for Alice Johnson ($inc) ---");
const updateCustRes = db.customers.updateOne(
  { mobileNumber: "9876543210" },
  { $inc: { totalOrders: 1 }, $set: { lastOrderDate: new Date() } }
);
print("Matched: " + updateCustRes.matchedCount + ", Modified: " + updateCustRes.modifiedCount);

// -------------------------------------------------------------------
// 5. DELETE OPERATIONS
// -------------------------------------------------------------------
print("\n>>> [STEP 5] DEMONSTRATING DELETE OPERATIONS...");

print("\n--- Deleting temporary test dish from db.menu_data ---");
const delMenuRes = db.menu_data.deleteOne({ name: "Tempura Test Dish" });
print("Deleted count in menu_data: " + delMenuRes.deletedCount);

print("\n--- Deleting cancelled test order from db.orders ---");
const delOrderRes = db.orders.deleteOne({ status: "Cancelled" });
print("Deleted count in orders: " + delOrderRes.deletedCount);

// -------------------------------------------------------------------
// 6. AGGREGATION PIPELINE (TOTAL REVENUE & SALES)
// -------------------------------------------------------------------
print("\n>>> [STEP 6] DEMONSTRATING AGGREGATION PIPELINE ON ORDERS...");
const salesSummary = db.orders.aggregate([
  {
    $group: {
      _id: "$foodItem",
      totalQuantitySold: { $sum: "$quantity" },
      totalRevenue: { $sum: "$totalAmount" }
    }
  },
  { $sort: { totalRevenue: -1 } }
]).toArray();
printjson(salesSummary);

print("\n=======================================================");
print("=== CRUD Demonstration Completed Successfully in food database ===");
print("=======================================================\n");
