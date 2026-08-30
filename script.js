// Heading Change
const heading = document.getElementById("heading");
const changeHeadingButton = document.getElementById("changeHeading");

changeHeadingButton.addEventListener("click", function() {
    heading.textContent = "The Heading Has Changed!";
});


// Real-time Background Color
const colorInput = document.getElementById("colorInput");
const card = document.querySelector(".card");

colorInput.addEventListener("input", function() {
    card.style.backgroundColor = colorInput.value;
});


// Dynamic List
const taskInput = document.getElementById("taskInput");
const addTaskButton = document.getElementById("addTask");
const taskList = document.getElementById("taskList");

addTaskButton.addEventListener("click", function() {

    if (taskInput.value.trim() === "") {
        return;
    }

    const newTask = document.createElement("li");

    newTask.textContent = taskInput.value;

    const deleteButton = document.createElement("button");

    deleteButton.textContent = "Delete";
    deleteButton.classList.add("deleteButton");

    deleteButton.addEventListener("click", function() {
        newTask.remove();
    });

    newTask.appendChild(deleteButton);

    taskList.appendChild(newTask);

    taskInput.value = "";
});