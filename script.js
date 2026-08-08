// DOM references
const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskContainer = document.getElementById("taskContainer");


// Event listener for form submission
taskForm.addEventListener("submit", function(e) {
    e.preventDefault();

    const taskText=taskInput.value.trim();

    if (taskText === "") {
        return;
    }

    addTask(taskText);

    taskInput.value = "";
});


// Function to add a task
function addTask(taskText) {

    const li = document.createElement("li");

    const span = document.createElement("span");
    span.textContent = taskText;

    const completeButton = document.createElement("button");
    completeButton.textContent = "Complete";

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";

    completeButton.addEventListener("click", function() {
        completeTask(li);
    });

    deleteButton.addEventListener("click", function() {
        deleteTask(li);
    });

    li.appendChild(span);
    li.appendChild(completeButton);
    li.appendChild(deleteButton);

    taskContainer.appendChild(li);

    saveTasks();
}


// Function to mark task as complete
function completeTask(taskElement) {

    taskElement.classList.toggle("completed");

    saveTasks();
}


// Function to delete task
function deleteTask(taskElement) {

    taskElement.remove();

    saveTasks();
}


// Function to save tasks to localStorage
function saveTasks() {

    const tasks = [];

    taskContainer.querySelectorAll("li").forEach(function(li) {

        tasks.push({
            text: li.querySelector("span").textContent,
            completed: li.classList.contains("completed")
        });

    });

    localStorage.setItem("tasks", JSON.stringify(tasks));
}


// Function to load tasks from localStorage
function loadTasks() {

    const storedTasks =
        JSON.parse(localStorage.getItem("tasks")) || [];

    storedTasks.forEach(function(task) {

        addTask(task.text);

        const lastTask = taskContainer.lastElementChild;

        if (task.completed) {
            lastTask.classList.add("completed");
        }

    });
}


// Initialize app
window.onload = function() {
    loadTasks();
};
