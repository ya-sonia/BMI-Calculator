// routes/bmiRoutes.js
const express = require("express");
const router = express.Router();
const { calculateBMIHandler } = require("../controllers/bmiController");

// Handle POST request
router.post("/", calculateBMIHandler);

// Handle GET request with query params (?weight=70&height=170)
router.get("/", calculateBMIHandler);

module.exports = router;
