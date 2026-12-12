// ======================================
// PLACEMENT PREP HUB – LITE
// ======================================


// 1. JavaScript Connection
console.log("Placement Prep Hub – Lite is running!");
console.log("Welcome to your Placement Preparation Dashboard!");


// 2. Welcome Greeting
const greeting = document.getElementById("greeting");

function updateGreeting() {

    const hour = new Date().getHours();

    if (hour < 12) {
        greeting.textContent = "Good Morning! ☀️";
    }
    else if (hour < 17) {
        greeting.textContent = "Good Afternoon! 🌤️";
    }
    else {
        greeting.textContent = "Good Evening! 🌙";
    }
}

updateGreeting();


// 3. Current Date and Time
const dateElement = document.getElementById("current-date");
const timeElement = document.getElementById("current-time");

function updateDateTime() {

    const now = new Date();

    // Display Current Date
    dateElement.textContent = now.toLocaleDateString("en-IN", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
    });

    // Display Current Time
    timeElement.textContent = now.toLocaleTimeString("en-IN", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true
    });
}


// 4. Initial Update
updateDateTime();


// 5. Update Clock Every Second
setInterval(updateDateTime, 1000);
// ======================================
// 6. OVERALL PREPARATION PROGRESS
// ======================================

const progressFill = document.querySelector(".progress-fill");
const progressPercentage = document.querySelector(".progress-percentage");

const dsaCount = document.getElementById("dsa-count");
const sqlCount = document.getElementById("sql-count");
const companiesCount = document.getElementById("companies-count");

// Restore Saved Counter Values

dsaCount.textContent = localStorage.getItem("dsaCount") || 0;
sqlCount.textContent = localStorage.getItem("sqlCount") || 0;

companiesCount.textContent = localStorage.getItem("companiesCount") || 0;

function updatePreparationProgress() {

    // Get completed activities
    const dsa = Number(dsaCount.textContent);
    const sql = Number(sqlCount.textContent);
    const companies = Number(companiesCount.textContent);

    // Maximum activities
    const totalActivities = 100;

    // Calculate completed activities
    const completedActivities = dsa + sql + companies;

    // Calculate progress percentage
    const progress = Math.min(
        Math.round((completedActivities / totalActivities) * 100),
        100
    );

    // Update percentage text
    progressPercentage.textContent = progress + "%";

    // Update progress bar
    progressFill.style.width = progress + "%";
}


// Initial Progress
updatePreparationProgress();
// Monitor Dashboard Counter Changes

const dashboardCounters = [
    dsaCount,
    sqlCount,
    companiesCount
];

const counterObserver = new MutationObserver(() => {
    updatePreparationProgress();
});

dashboardCounters.forEach(counter => {

    counterObserver.observe(counter, {
        childList: true,
        characterData: true,
        subtree: true
    });

});
// ======================================
// 8. DSA PROBLEM TRACKER
// ======================================

const addDsaButton = document.getElementById("add-dsa-btn");

addDsaButton.addEventListener("click", function () {

    let currentCount = Number(dsaCount.textContent);

    currentCount++;

    dsaCount.textContent = currentCount;
    localStorage.setItem("dsaCount", currentCount);

});
// ======================================
// 9. COMPANY TRACKER
// ======================================

const addCompanyButton = document.getElementById("add-company-btn");

addCompanyButton.addEventListener("click", function () {

    let currentCount = Number(companiesCount.textContent);

    currentCount++;

    companiesCount.textContent = currentCount;
    localStorage.setItem("companiesCount", currentCount);

});
// ======================================
// 10. REMOVE DSA PROBLEM
// ======================================

const removeDsaButton = document.getElementById("remove-dsa-btn");

removeDsaButton.addEventListener("click", function () {

    let currentCount = Number(dsaCount.textContent);

    if (currentCount > 0) {

        currentCount--;

        dsaCount.textContent = currentCount;
        localStorage.setItem("dsaCount", currentCount);

    }

});
// ======================================
// 11. REMOVE COMPANY
// ======================================

const removeCompanyButton = document.getElementById("remove-company-btn");

removeCompanyButton.addEventListener("click", function () {

    let currentCount = Number(companiesCount.textContent);

    if (currentCount > 0) {

        currentCount--;

        companiesCount.textContent = currentCount;
        localStorage.setItem("companiesCount", currentCount);

    }

});



// ======================================
// 12. SQL PRACTICE TRACKER
// ======================================

const addSqlButton = document.getElementById("add-sql-btn");

addSqlButton.addEventListener("click", function () {

    let currentCount = Number(sqlCount.textContent);

    currentCount++;

    sqlCount.textContent = currentCount;

    localStorage.setItem("sqlCount", currentCount);

});
// ======================================
// 13. REMOVE SQL PRACTICE
// ======================================

const removeSqlButton = document.getElementById("remove-sql-btn");

removeSqlButton.addEventListener("click", function () {

    let currentCount = Number(sqlCount.textContent);

    if (currentCount > 0) {

        currentCount--;

        sqlCount.textContent = currentCount;

        localStorage.setItem("sqlCount", currentCount);

    }

});
// ======================================
// 14. STUDY STREAK TRACKER
// ======================================

const streakCount = document.getElementById("streak-count");

const streakButton = document.getElementById("streak-btn");

// Restore Saved Streak
let currentStreak = Number(localStorage.getItem("streakCount")) || 0;

let lastPracticeDate = localStorage.getItem("lastPracticeDate");

streakCount.textContent = currentStreak;


// Get Today's Date
function getTodayDate() {

    const today = new Date();

    return today.getFullYear() + "-" +
        String(today.getMonth() + 1).padStart(2, "0") + "-" +
        String(today.getDate()).padStart(2, "0");

}


// Mark Today's Practice
console.log("Streak Count:", streakCount);
console.log("Streak Button:", streakButton);
streakButton.addEventListener("click", function () {
     console.log("Study Streak button clicked!");

    const today = getTodayDate();

    if (lastPracticeDate === today) {

        alert("You have already marked today's practice!");

        return;

    }

    if (lastPracticeDate) {

        const previousDate = new Date(lastPracticeDate + "T00:00:00");

        const yesterday = new Date();

        yesterday.setDate(yesterday.getDate() - 1);

        const yesterdayDate =
            yesterday.getFullYear() + "-" +
            String(yesterday.getMonth() + 1).padStart(2, "0") + "-" +
            String(yesterday.getDate()).padStart(2, "0");

        if (lastPracticeDate === yesterdayDate) {

            currentStreak++;

        } else {

            currentStreak = 1;

        }

    } else {

        currentStreak = 1;

    }

    lastPracticeDate = today;

    streakCount.textContent = currentStreak;

    localStorage.setItem("streakCount", currentStreak);

    localStorage.setItem("lastPracticeDate", today);

    alert("Great job! Your study streak is updated! 🔥");

});