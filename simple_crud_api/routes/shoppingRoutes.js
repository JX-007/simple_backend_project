const express = require("express");
const router = express.Router();

// In-memory "database"
let items = [
  { id: 1, name: "Apple", price: 1.5 },
  { id: 2, name: "Banana", price: 1.2 },
  { id: 3, name: "Milk", price: 6.5 }
];
let currentId = items.length + 1;

// POST /items
router.post("/items", (req, res) => {
  const { name, price } = req.body;

  if (!name) return res.status(400).json({ success: false, message: "Name is required" });
  if (price === undefined) return res.status(400).json({ success: false, message: "Price is required" });

  const newItem = { id: currentId++, name, price };
  items.push(newItem);
  res.status(201).json({ success: true, message: "Item added successfully", item: newItem });
});

// GET all items
router.get("/items", (req, res) => {
  res.json({ success: true, items });
});

// GET item by ID
router.get("/items/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const item = items.find(i => i.id === id);
  if (!item) return res.status(404).json({ success: false, message: "Item not found" });
  res.json({ success: true, item });
});

// PUT update item
router.put("/items/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const { name, price } = req.body;
  const item = items.find(i => i.id === id);
  if (!item) return res.status(404).json({ success: false, message: "Item not found" });

  if (name) item.name = name;
  if (price !== undefined) item.price = price;

  res.json({ success: true, message: "Item updated successfully", item });
});

// DELETE item
router.delete("/items/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = items.findIndex(i => i.id === id);
  if (index === -1) return res.status(404).json({ success: false, message: "Item not found" });

  const deletedItem = items.splice(index, 1);
  // Display success message & changed item list
  res.json({ success: true, message: "Item deleted successfully", items});
});

module.exports = router;
