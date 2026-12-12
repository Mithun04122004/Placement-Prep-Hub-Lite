// ======================================
// STUDY PLANNER FUNCTIONALITY
// ======================================

const taskInput = document.getElementById("task-input");
const taskDate = document.getElementById("task-date");
const addTaskButton = document.getElementById("add-task-btn");
const taskList = document.getElementById("task-list");

// Load saved tasks
let tasks = JSON.parse(localStorage.getItem("studyTasks")) || [];

// Display tasks
function displayTasks() {

    taskList.innerHTML = "";

    tasks.forEach((task, index) => {

        const li = document.createElement("li");

        li.textContent = task.name + " - " + task.date + " ";

        // Complete button
        const completeButton = document.createElement("button");

        completeButton.textContent = task.completed ? "Completed" : "Complete";

        completeButton.addEventListener("click", function () {

            tasks[index].completed = !tasks[index].completed;

            saveTasks();

        });

        // Remove button
        const removeButton = document.createElement("button");

        removeButton.textContent = "Remove";

        removeButton.addEventListener("click", function () {

            tasks.splice(index, 1);

            saveTasks();

        });

        li.appendChild(completeButton);
        li.appendChild(removeButton);

        taskList.appendChild(li);

    });

}

// Save tasks
function saveTasks() {

    localStorage.setItem("studyTasks", JSON.stringify(tasks));

    displayTasks();

}

// Add task
addTaskButton.addEventListener("click", function () {

    const name = taskInput.value.trim();
    const date = taskDate.value;

    if (name === "" || date === "") {

        alert("Please enter a task and select a date!");

        return;

    }

    tasks.push({

        name: name,
        date: date,
        completed: false

    });

    saveTasks();

    taskInput.value = "";
    taskDate.value = "";

    alert("Study task added successfully!");

});

// Load tasks when page opens
displayTasks();