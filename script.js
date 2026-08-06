// ===============================
// Premium Glass Clock
// Made by Prabhnoor ❤️
// ===============================

const time = document.getElementById("time");
const date = document.getElementById("date");
const day = document.getElementById("day");

const days = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday"
];

const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December"
];

function updateClock() {

    const now = new Date();

    let hour = now.getHours();
    let minute = now.getMinutes();
    let second = now.getSeconds();

    const ampm = hour >= 12 ? "PM" : "AM";

    hour = hour % 12;
    hour = hour === 0 ? 12 : hour;

    hour = String(hour).padStart(2, "0");
    minute = String(minute).padStart(2, "0");
    second = String(second).padStart(2, "0");

    time.textContent = `${hour}:${minute}:${second} ${ampm}`;

    date.textContent =
        `${String(now.getDate()).padStart(2, "0")} ${months[now.getMonth()]} ${now.getFullYear()}`;

    day.textContent = days[now.getDay()];

    // Smooth pulse animation every second
    time.animate(
        [
            {
                transform: "scale(1)"
            },
            {
                transform: "scale(1.02)"
            },
            {
                transform: "scale(1)"
            }
        ],
        {
            duration: 350,
            easing: "ease-out"
        }
    );
}

// Start
updateClock();

// Update every second
setInterval(updateClock, 1000);