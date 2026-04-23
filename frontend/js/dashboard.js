document.getElementById("bmiForm").addEventListener("submit", generatePlan);

function calculateBMI(weight, height) {
  height = height / 100;
  return (weight / (height * height)).toFixed(1);
}

function getBMICategory(bmi) {
  if (bmi < 18.5) return "Underweight";
  if (bmi < 25) return "Normal";
  if (bmi < 30) return "Overweight";
  return "Obese";
}

function getMealPlan(category, preference) {
  const plans = {
    Normal: {
      Balanced: { breakfast: "Oats", lunch: "Rice and dal", snack: "Fruit", dinner: "Chapati and curry" },
      Vegetarian: { breakfast: "Poha", lunch: "Khichdi", snack: "Banana", dinner: "Veg pulao" },
      Keto: { breakfast: "Eggs", lunch: "Grilled chicken", snack: "Cheese", dinner: "Cauliflower rice" },
      Vegan: { breakfast: "Chia pudding", lunch: "Quinoa bowl", snack: "Nuts", dinner: "Tofu stir fry" }
    },
    Underweight: {
      Balanced: { breakfast: "PB toast", lunch: "Paratha", snack: "Milkshake", dinner: "Rajma rice" }
    },
    Overweight: {
      Balanced: { breakfast: "Yogurt", lunch: "Tofu salad", snack: "Carrot sticks", dinner: "Soup and roti" }
    },
    Obese: {
      Balanced: { breakfast: "Smoothie", lunch: "Steamed veggies", snack: "Fruit", dinner: "Low-carb soup" }
    }
  };
  return plans[category]?.[preference] || plans["Normal"]["Balanced"];
}

function generatePlan(e) {
  e.preventDefault();
  const name = document.getElementById("name").value;
  const weight = parseFloat(document.getElementById("weight").value);
  const height = parseFloat(document.getElementById("height").value);
  const preference = document.getElementById("preference").value;

  const bmi = calculateBMI(weight, height);
  const category = getBMICategory(bmi);
  const mealPlan = getMealPlan(category, preference);

  document.getElementById("result").innerHTML = `
    <h3>Hello ${name}, your BMI is ${bmi} (${category})</h3>
    <ul>
      <li><strong>Breakfast:</strong> ${mealPlan.breakfast}</li>
      <li><strong>Lunch:</strong> ${mealPlan.lunch}</li>
      <li><strong>Snack:</strong> ${mealPlan.snack}</li>
      <li><strong>Dinner:</strong> ${mealPlan.dinner}</li>
    </ul>`;
}

function showWeeklyRoutine() {
  const weight = parseFloat(document.getElementById("weight").value);
  const height = parseFloat(document.getElementById("height").value);
  const preference = document.getElementById("preference").value;
  const bmi = calculateBMI(weight, height);
  const category = getBMICategory(bmi);
  const mealPlan = getMealPlan(category, preference);

  let plan = `<h3>Your Weekly Routine (${category})</h3><ol>`;
  for (let i = 1; i <= 7; i++) {
    plan += `<li><strong>Day ${i}</strong>
    <ul>
      <li>Breakfast: ${mealPlan.breakfast}</li>
      <li>Lunch: ${mealPlan.lunch}</li>
      <li>Snack: ${mealPlan.snack}</li>
      <li>Dinner: ${mealPlan.dinner}</li>
    </ul></li>`;
  }
  plan += "</ol>";
  document.getElementById("result").innerHTML = plan;
}

