// utils/bmiHelper.js
function calculateBMI(weightKg, heightCm) {
  const weight = parseFloat(weightKg);
  const height = parseFloat(heightCm);

  if (!isFinite(weight) || !isFinite(height) || weight <= 0 || height <= 0) {
    return { error: "Weight and height must be positive numbers." };
  }

  const heightM = height / 100;
  const bmi = weight / (heightM * heightM);
  const bmiRounded = Math.round(bmi * 10) / 10;

  let category;
  if (bmi < 18.5) category = "Underweight";
  else if (bmi < 25) category = "Normal";
  else if (bmi < 30) category = "Overweight";
  else category = "Obesity";

  return { bmi: bmiRounded, category };
}

module.exports = { calculateBMI };
