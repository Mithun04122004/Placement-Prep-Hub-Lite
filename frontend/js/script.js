// ======================================
// PLACEMENT PREP HUB - LITE (DASHBOARD)
// ======================================

const greeting = document.getElementById("greeting");

function updateGreeting() {
    const hour = new Date().getHours();
    if (hour < 12) {
        greeting.textContent = "Good Morning! ☀️";
    } else if (hour < 17) {
        greeting.textContent = "Good Afternoon! 🌤️";
    } else {
        greeting.textContent = "Good Evening! 🌙";
    }
}

updateGreeting();

const dateElement = document.getElementById("current-date");
const timeElement = document.getElementById("current-time");

function updateDateTime() {
    const now = new Date();
    dateElement.textContent = now.toLocaleDateString("en-IN", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
    });
    timeElement.textContent = now.toLocaleTimeString("en-IN", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true
    });
}

updateDateTime();
setInterval(updateDateTime, 1000);

const progressFill = document.querySelector(".progress-fill");
const progressPercentage = document.querySelector(".progress-percentage");
const dsaCount = document.getElementById("dsa-count");
const sqlCount = document.getElementById("sql-count");
const companiesCount = document.getElementById("companies-count");
const streakCount = document.getElementById("streak-count");

function renderDashboard(data) {
    dsaCount.textContent = data.dsaCount ?? 0;
    sqlCount.textContent = data.sqlCount ?? 0;
    companiesCount.textContent = data.companiesCount ?? 0;
    streakCount.textContent = data.streakCount ?? 0;

    const progress = data.progressPercentage ?? 0;
    progressPercentage.textContent = progress + "%";
    progressFill.style.width = progress + "%";
}

async function loadDashboard() {
    try {
        const data = await apiRequest("/dashboard");
        renderDashboard(data);
    } catch (err) {
        console.error("Failed to load dashboard:", err);
    }
}

async function adjustCounter(type, delta) {
    try {
        const data = await apiRequest("/dashboard/counters", {
            method: "PATCH",
            body: JSON.stringify({ type, delta })
        });
        renderDashboard(data);
    } catch (err) {
        alert(err.message);
    }
}

document.getElementById("add-dsa-btn").addEventListener("click", () => adjustCounter("dsa", 1));
document.getElementById("remove-dsa-btn").addEventListener("click", () => adjustCounter("dsa", -1));
document.getElementById("add-sql-btn").addEventListener("click", () => adjustCounter("sql", 1));
document.getElementById("remove-sql-btn").addEventListener("click", () => adjustCounter("sql", -1));

document.getElementById("add-company-btn").addEventListener("click", async () => {
    const name = prompt("Enter company name:");
    if (!name || !name.trim()) {
        return;
    }
    try {
        await apiRequest("/companies", {
            method: "POST",
            body: JSON.stringify({ name: name.trim(), status: "Applied" })
        });
        await loadDashboard();
    } catch (err) {
        alert(err.message);
    }
});

document.getElementById("remove-company-btn").addEventListener("click", async () => {
    try {
        await apiRequest("/companies/latest", { method: "DELETE" });
        await loadDashboard();
    } catch (err) {
        if (err.status !== 404) {
            alert(err.message);
        }
    }
});

document.getElementById("streak-btn").addEventListener("click", async () => {
    try {
        const data = await apiRequest("/dashboard/streak", { method: "POST" });
        renderDashboard(data);
        alert("Great job! Your study streak is updated! 🔥");
    } catch (err) {
        if (err.status === 409) {
            alert("You have already marked today's practice!");
        } else {
            alert(err.message);
        }
    }
});

loadDashboard();
