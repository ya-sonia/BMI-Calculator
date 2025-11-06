// controllers/bmiController.js
const { calculateBMI } = require("../utils/bmiHelper");

function calculateBMIHandler(req, res) {
  // Get data from body or query
  const weight = req.body.weight || req.query.weight;
  const height = req.body.height || req.query.height;

  if (!weight || !height) {
    return res.status(400).json({ error: "Please provide weight and height." });
  }

  const result = calculateBMI(weight, height);
  if (result.error) return res.status(400).json(result);

  res.json(result);
}

module.exports = { calculateBMIHandler };
