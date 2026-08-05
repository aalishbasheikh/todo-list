let taskInput = document.getElementById("taskInput");
let addBtn = document.getElementById("addBtn");
let taskList = document.getElementById("taskList");

addBtn.addEventListener("click", addTask);

function addTask() {

    let task = taskInput.value.trim();

    if (task === "") {
        alert("Please enter a task");
        return;
    }

    let li = document.createElement("li");

    let span = document.createElement("span");
    span.innerText = task;

    // Complete Task
    span.addEventListener("click", function () {
        span.classList.toggle("completed");
    });

    // Buttons container
    let div = document.createElement("div");

    // Edit Button
    let editBtn = document.createElement("button");
    editBtn.innerText = "Edit";

    editBtn.addEventListener("click", function () {

        let updatedTask = prompt("Edit your task", span.innerText);

        if (updatedTask !== null && updatedTask.trim() !== "") {
            span.innerText = updatedTask;
        }
    });

    // Delete Button
    let deleteBtn = document.createElement("button");
    deleteBtn.innerText = "Delete";
    deleteBtn.classList.add("delete-btn");

    deleteBtn.addEventListener("click", function () {
        li.remove();
    });

    div.appendChild(editBtn);
    div.appendChild(deleteBtn);

    li.appendChild(span);
    li.appendChild(div);

    taskList.appendChild(li);

    taskInput.value = "";
}