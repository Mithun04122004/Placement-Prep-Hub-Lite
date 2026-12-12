// ======================================
// LEETCODE TRACKER
// ======================================

const leetcodeCount = document.getElementById("leetcode-count");

const addLeetcodeButton = document.getElementById("add-leetcode-btn");

const removeLeetcodeButton = document.getElementById("remove-leetcode-btn");
// Get Problem Input Elements

const problemName = document.getElementById("problem-name");

const problemDifficulty = document.getElementById("problem-difficulty");

const problemTopic = document.getElementById("problem-topic");
// Get Problem List

const problemList = document.getElementById("problem-list");
// Load Saved Problems

let problems = JSON.parse(localStorage.getItem("leetcodeProblems")) || [];

// Load saved count
let currentCount = Number(localStorage.getItem("leetcodeCount")) || 0;

// Display saved count
leetcodeCount.textContent = currentCount;

// Add problem
// Add problem with details

addLeetcodeButton.addEventListener("click", function () {

    const name = problemName.value.trim();

    const difficulty = problemDifficulty.value;

    const topic = problemTopic.value.trim();

    if (name === "" || difficulty === "" || topic === "") {
        alert("Please fill all problem details!");
        return;
    }

    const newProblem = {
        name: name,
        difficulty: difficulty,
        topic: topic
    };

    problems.push(newProblem);

    localStorage.setItem("leetcodeProblems", JSON.stringify(problems));

    currentCount = problems.length;

    leetcodeCount.textContent = currentCount;

    localStorage.setItem("leetcodeCount", currentCount);

    problemName.value = "";
    problemDifficulty.value = "";
    problemTopic.value = "";

    displayProblems();

    alert("Problem added successfully!");

});

// Remove problem
// ======================================
// REMOVE LEETCODE PROBLEM
// ======================================

removeLeetcodeButton.addEventListener("click", function () {

    if (problems.length > 0) {

        problems.pop();

        localStorage.setItem("leetcodeProblems", JSON.stringify(problems));

        currentCount = problems.length;

        leetcodeCount.textContent = currentCount;

        localStorage.setItem("leetcodeCount", currentCount);

        displayProblems();

        alert("Problem removed successfully!");

    }

});
// Display Completed Problems

function displayProblems() {

    problemList.innerHTML = "";

    problems.forEach((problem, index) => {

        const li = document.createElement("li");

        li.innerHTML = `
            <strong>${problem.name}</strong>
            - ${problem.difficulty}
            - ${problem.topic}

            <button onclick="deleteProblem(${index})">
                Delete
            </button>
        `;

        problemList.appendChild(li);

    });

}
// Display saved problems when page opens

displayProblems();
// ======================================
// DELETE INDIVIDUAL LEETCODE PROBLEM
// ======================================

function deleteProblem(index) {

    problems.splice(index, 1);

    localStorage.setItem("leetcodeProblems", JSON.stringify(problems));

    currentCount = problems.length;

    leetcodeCount.textContent = currentCount;

    localStorage.setItem("leetcodeCount", currentCount);

    displayProblems();

}
