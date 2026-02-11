// Import express
const express = require("express");
const cors = require("cors");

// Create express app
const app = express();
app.use(cors());
app.use(express.json()); // Parse JSON

// Sample products
const products = [
  { id: 1, name: "Summer Dress", price: 1200, image: "https://via.placeholder.com/150" },
  { id: 2, name: "Evening Gown", price: 3500, image: "https://via.placeholder.com/150" },
  { id: 3, name: "Casual Shirt", price: 800, image: "https://via.placeholder.com/150" },
  { id: 4, name: "Jeans", price: 1500, image: "https://via.placeholder.com/150" },
  { id: 5, name: "Lipstick", price: 500, image: "https://via.placeholder.com/150" },
  { id: 6, name: "Eyeliner", price: 300, image: "https://via.placeholder.com/150" }
];

// Define products route
app.get("/products", (req, res) => {
  res.json(products);
});

// Start server
app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});


