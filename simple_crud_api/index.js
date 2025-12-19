const express = require("express");
const app = express();
app.use(express.json());

// Import shopping routes
const shoppingRoutes = require("./routes/shoppingRoutes");

// Mount router at /shopping
app.use("/shopping", shoppingRoutes);

// Start server
const PORT = 3000;
app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}/shopping`));
