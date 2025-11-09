function goToPage(pageId) {
  document.querySelectorAll('.page').forEach(p => p.style.display = 'none');
  document.getElementById(pageId).style.display = 'block';
}

// BMI and Fitness Plan
function calculatePlan() {
  const name = document.getElementById('userName').value.trim();
  const mobile = document.getElementById('mobile').value.trim();
  const gender = document.getElementById('gender').value;
  const age = parseInt(document.getElementById('age').value);
  const height = parseFloat(document.getElementById('height').value);
  const weight = parseFloat(document.getElementById('weight').value);

  if (!name || !mobile || !gender || !age || !height || !weight) {
    alert("Please fill all fields!");
    return;
  }

  // Save user data locally
  localStorage.setItem("userData", JSON.stringify({ name, gender, age, height, weight }));

  const bmi = (weight / ((height / 100) ** 2)).toFixed(1);
  let plan = "";

  if (bmi < 18.5) {
    plan = "You are underweight. Eat more protein and do light muscle-building exercises.";
  } else if (bmi <= 24.9) {
    plan = "You’re healthy! Maintain your current fitness routine and eat balanced meals.";
  } else {
    plan = "You’re overweight. Add cardio workouts and eat more fiber-rich foods.";
  }

  const quotes = [
    "Train like a beast, look like a beauty.",
    "Fitness is not a destination, it's a lifestyle.",
    "Sweat, Smile, and Repeat!",
    "Push harder than yesterday if you want a different tomorrow."
  ];
  const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];

  document.getElementById('result').innerHTML = `
    <p><b>Hello, ${name}!</b></p>
    <p>Your BMI is <b>${bmi}</b>.</p>
    <p>${plan}</p>
    <p><i>"${randomQuote}"</i></p>
  `;

  goToPage('resultPage');
}

// Browser Notifications
function enableNotifications() {
  if (!("Notification" in window)) {
    alert("This browser does not support notifications.");
    return;
  }

  Notification.requestPermission().then(permission => {
    if (permission === "granted") {
      new Notification("💪 WebFit Reminder", {
        body: "Time to check your daily fitness goal!",
        icon: "https://cdn-icons-png.flaticon.com/512/2966/2966486.png"
      });
    } else {
      alert("You denied notifications. Enable them in your browser settings.");
    }
  });
}

// Auto-fill saved user data
window.onload = () => {
  const saved = localStorage.getItem("userData");
  if (saved) {
    const data = JSON.parse(saved);
    document.getElementById("userName").value = data.name;
    document.getElementById("gender").value = data.gender;
  }
};
