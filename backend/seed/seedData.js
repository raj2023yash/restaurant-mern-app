const initialMenuItems = [
  {
    name: "Broccoli Pie",
    description: "A green pie with an earthy crust",
    price: 12.99,
    image: "https://images.unsplash.com/photo-1541832676-9b763b0239ab?auto=format&fit=crop&w=600&q=80",
    category: "Main Dish",
    isAvailable: true
  },
  {
    name: "Eggplant Smoothie",
    description: "A purple shake with an earthy quake",
    price: 5.99,
    image: "https://images.unsplash.com/photo-1553530666-ba11a7da3888?auto=format&fit=crop&w=600&q=80",
    category: "Beverage",
    isAvailable: true
  },
  {
    name: "Watermelon Sushi",
    description: "A red roll with atmospheric sweetness",
    price: 8.99,
    image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=600&q=80",
    category: "Appetizer",
    isAvailable: true
  },
  {
    name: "Avocado Lime Pasta",
    description: "Silky cilantro avocado cream over house-made durum fettuccine",
    price: 14.50,
    image: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=600&q=80",
    category: "Main Dish",
    isAvailable: true
  },
  {
    name: "Roasted Beetroot Salad",
    description: "Golden beets, fresh baby arugula, candied pecans, and citrus vinaigrette",
    price: 10.25,
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=600&q=80",
    category: "Salad",
    isAvailable: true
  },
  {
    name: "Wild Truffle Risotto",
    description: "Creamy Arborio rice with sauteed forest mushrooms and white truffle drizzle",
    price: 16.75,
    image: "https://images.unsplash.com/photo-1633964913295-ceb43826e7c9?auto=format&fit=crop&w=600&q=80",
    category: "Main Dish",
    isAvailable: true
  },
  {
    name: "Zucchini Blossom Quesadilla",
    description: "Charred heirloom corn tortilla with squash blossoms and melted cashew pepper jack",
    price: 11.50,
    image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=600&q=80",
    category: "Appetizer",
    isAvailable: true
  },
  {
    name: "Alphonso Chia Parfait",
    description: "Layered chilled coconut milk chia pudding with fresh seasonal mango puree",
    price: 6.50,
    image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=600&q=80",
    category: "Dessert",
    isAvailable: true
  }
];

const initialCustomers = [
  {
    name: "Alice Johnson",
    mobileNumber: "9876543210",
    deliveryAddress: "42 Greenfield Lane, Apt 3B, New Delhi",
    totalOrders: 3
  },
  {
    name: "David Smith",
    mobileNumber: "9123456780",
    deliveryAddress: "15 Park Boulevard, Suite 102, Mumbai",
    totalOrders: 1
  }
];

const initialOrders = [
  {
    customerName: "Alice Johnson",
    mobileNumber: "9876543210",
    foodItem: "Broccoli Pie",
    price: 12.99,
    quantity: 2,
    totalAmount: 25.98,
    deliveryAddress: "42 Greenfield Lane, Apt 3B, New Delhi",
    status: "Delivered"
  },
  {
    customerName: "David Smith",
    mobileNumber: "9123456780",
    foodItem: "Eggplant Smoothie",
    price: 5.99,
    quantity: 1,
    totalAmount: 5.99,
    deliveryAddress: "15 Park Boulevard, Suite 102, Mumbai",
    status: "Preparing"
  }
];

module.exports = {
  initialMenuItems,
  initialCustomers,
  initialOrders
};
