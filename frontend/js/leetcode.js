// ======================================
// LEETCODE TRACKER
// ======================================

const leetcodeCount = document.getElementById("leetcode-count");
const addLeetcodeButton = document.getElementById("add-leetcode-btn");
const removeLeetcodeButton = document.getElementById("remove-leetcode-btn");
const problemName = document.getElementById("problem-name");
const problemDifficulty = document.getElementById("problem-difficulty");
const problemTopic = document.getElementById("problem-topic");
const problemList = document.getElementById("problem-list");

let problems = [];

function displayProblems() {
    problemList.innerHTML = "";
    leetcodeCount.textContent = problems.length;

    problems.forEach((problem) => {
        const li = document.createElement("li");

        const title = document.createElement("strong");
        title.textContent = problem.name;

        const details = document.createTextNode(` - ${problem.difficulty} - ${problem.topic} `);

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.addEventListener("click", async function () {
            try {
                await apiRequest(`/problems/${problem.id}`, { method: "DELETE" });
                await loadProblems();
            } catch (err) {
                alert(err.message);
            }
        });

        li.appendChild(title);
        li.appendChild(details);
        li.appendChild(deleteButton);
        problemList.appendChild(li);
    });
}

async function loadProblems() {
    try {
        problems = await apiRequest("/problems");
        displayProblems();
    } catch (err) {
        console.error("Failed to load problems:", err);
    }
}

addLeetcodeButton.addEventListener("click", async function () {
    const name = problemName.value.trim();
    const difficulty = problemDifficulty.value;
    const topic = problemTopic.value.trim();

    if (name === "" || difficulty === "" || topic === "") {
        alert("Please fill all problem details!");
        return;
    }

    try {
        await apiRequest("/problems", {
            method: "POST",
            body: JSON.stringify({ name, difficulty, topic })
        });
        problemName.value = "";
        problemDifficulty.value = "";
        problemTopic.value = "";
        await loadProblems();
        alert("Problem added successfully!");
    } catch (err) {
        alert(err.message);
    }
});

removeLeetcodeButton.addEventListener("click", async function () {
    if (problems.length === 0) {
        return;
    }
    try {
        await apiRequest("/problems/latest", { method: "DELETE" });
        await loadProblems();
        alert("Problem removed successfully!");
    } catch (err) {
        alert(err.message);
    }
});

loadProblems();
