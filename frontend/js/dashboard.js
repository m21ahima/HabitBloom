const API = "http://localhost:5000/api";
const token = localStorage.getItem("token");

if (!token) location.href = "index.html";

function logout() {
  localStorage.removeItem("token");
  location.href = "index.html";
}

// Add Habit
async function addHabit() {
  const title = document.getElementById("habitInput").value;

  await fetch(API + "/habits", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-auth-token": token
    },
    body: JSON.stringify({ title })
  });

  document.getElementById("habitInput").value = "";
  loadHabits();
}

// Load Habits
async function loadHabits() {
  const res = await fetch(API + "/habits", {
    headers: { "x-auth-token": token }
  });

  const habits = await res.json();

  document.getElementById("habitList").innerHTML =
    habits
      .map(h => `<div class="habit">${h.title}</div>`)
      .join("");
}

loadHabits();

// Save Mood
async function saveMood() {
  const mood = document.getElementById("moodSelect").value;
  const date = new Date().toISOString().split("T")[0];

  await fetch(API + "/mood", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-auth-token": token
    },
    body: JSON.stringify({ moodType: mood, date })
  });

  document.getElementById("quote").innerText =
    `"${getQuote(mood)}"`;
}

function getQuote(mood) {
  const quotes = {
    Happy: "Keep smiling, your habits are blooming!",
    Sad: "Take it slow—small steps still count.",
    Stressed: "Breathe. You are stronger than you think.",
    Excited: "Use your energy to build amazing habits!"
  };
  return quotes[mood];
}
