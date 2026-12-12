// ======================================
// STUDY PLANNER FUNCTIONALITY
// ======================================

const taskInput = document.getElementById("task-input");
const taskDate = document.getElementById("task-date");
const addTaskButton = document.getElementById("add-task-btn");
const taskList = document.getElementById("task-list");

let tasks = [];

function displayTasks() {
    taskList.innerHTML = "";

    tasks.forEach((task) => {
        const li = document.createElement("li");
        li.textContent = `${task.name} - ${task.taskDate} `;

        const completeButton = document.createElement("button");
        completeButton.textContent = task.completed ? "Completed" : "Complete";
        completeButton.addEventListener("click", async function () {
            try {
                await apiRequest(`/tasks/${task.id}/toggle`, { method: "PATCH" });
                await loadTasks();
            } catch (err) {
                alert(err.message);
            }
        });

        const removeButton = document.createElement("button");
        removeButton.textContent = "Remove";
        removeButton.addEventListener("click", async function () {
            try {
                await apiRequest(`/tasks/${task.id}`, { method: "DELETE" });
                await loadTasks();
            } catch (err) {
                alert(err.message);
            }
        });

        li.appendChild(completeButton);
        li.appendChild(removeButton);
        taskList.appendChild(li);
    });
}

async function loadTasks() {
    try {
        tasks = await apiRequest("/tasks");
        displayTasks();
    } catch (err) {
        console.error("Failed to load study tasks:", err);
    }
}

addTaskButton.addEventListener("click", async function () {
    const name = taskInput.value.trim();
    const date = taskDate.value;

    if (name === "" || date === "") {
        alert("Please enter a task and select a date!");
        return;
    }

    try {
        await apiRequest("/tasks", {
            method: "POST",
            body: JSON.stringify({ name, taskDate: date })
        });
        taskInput.value = "";
        taskDate.value = "";
        await loadTasks();
        alert("Study task added successfully!");
    } catch (err) {
        alert(err.message);
    }
});

loadTasks();
