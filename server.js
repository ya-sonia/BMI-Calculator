// server.js
const express = require("express");
const path = require("path");
const bmiRoutes = require("./routes/bmiRouters");

const app = express();
const PORT = 3000;

// Middleware for form data and JSON
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Serve static files (index.html)
app.use(express.static(path.join(__dirname, "public")));

// Use the routes
app.use("/api/bmi", bmiRoutes);

// Health check
app.get("/health", (req, res) => res.json({ status: "ok" }));

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
