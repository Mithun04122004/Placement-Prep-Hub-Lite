// ======================================
// STATISTICS DASHBOARD
// ======================================

document.getElementById("stats-dsa").textContent =
    localStorage.getItem("dsaCount") || 0;

document.getElementById("stats-sql").textContent =
    localStorage.getItem("sqlCount") || 0;

document.getElementById("stats-companies").textContent =
    localStorage.getItem("companiesCount") || 0;

document.getElementById("stats-streak").textContent =
    localStorage.getItem("streakCount") || 0;

document.getElementById("stats-leetcode").textContent =
    localStorage.getItem("leetcodeCount") || 0;