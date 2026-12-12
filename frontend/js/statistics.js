// ======================================
// STATISTICS DASHBOARD
// ======================================

async function loadStatistics() {
    try {
        const stats = await apiRequest("/statistics");
        document.getElementById("stats-dsa").textContent = stats.dsaCount ?? 0;
        document.getElementById("stats-sql").textContent = stats.sqlCount ?? 0;
        document.getElementById("stats-companies").textContent = stats.companiesCount ?? 0;
        document.getElementById("stats-streak").textContent = stats.streakCount ?? 0;
        document.getElementById("stats-leetcode").textContent = stats.leetcodeCount ?? 0;
    } catch (err) {
        console.error("Failed to load statistics:", err);
    }
}

loadStatistics();
