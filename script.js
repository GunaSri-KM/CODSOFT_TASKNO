// Get HTML elements
const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

const totalTasks = document.getElementById("totalTasks");
const completedTasks = document.getElementById("completedTasks");
const pendingTasks = document.getElementById("pendingTasks");

const searchInput = document.getElementById("searchInput");
const filterButtons = document.querySelectorAll(".filter-btn");

// Store tasks
let tasks = JSON.parse(localStorage.getItem("taskflow_tasks")) || [];
let currentFilter = "all";

// Save tasks
function saveTasks() {
  localStorage.setItem("taskflow_tasks", JSON.stringify(tasks));
}

// Update task counts
function updateStats() {
  totalTasks.textContent = tasks.length;

  const completed = tasks.filter((task) => task.completed).length;

  completedTasks.textContent = completed;
  pendingTasks.textContent = tasks.length - completed;
}

// Display tasks
function displayTasks() {
  taskList.innerHTML = "";

  const searchValue = searchInput.value.toLowerCase();

  const filteredTasks = tasks.filter((task) => {
    const matchesSearch = task.text.toLowerCase().includes(searchValue);

    if (currentFilter === "completed") {
      return matchesSearch && task.completed;
    }

    if (currentFilter === "pending") {
      return matchesSearch && !task.completed;
    }

    return matchesSearch;
  });

  if (filteredTasks.length === 0) {
    taskList.innerHTML = `
            <p class="empty-state">No tasks found. Add your first task!</p>
        `;
  }

  filteredTasks.forEach((task) => {
    const taskItem = document.createElement("div");
    taskItem.className = "task-item";

    if (task.completed) {
      taskItem.classList.add("completed");
    }

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.completed;

    checkbox.addEventListener("change", function () {
      task.completed = checkbox.checked;
      saveTasks();
      displayTasks();
    });

    const taskText = document.createElement("span");
    taskText.className = "task-text";
    taskText.textContent = task.text;

    const actions = document.createElement("div");
    actions.className = "task-actions";

    const editButton = document.createElement("button");
    editButton.textContent = "Edit";
    editButton.className = "edit-btn";

    editButton.addEventListener("click", function () {
      const newText = prompt("Edit your task:", task.text);

      if (newText !== null && newText.trim() !== "") {
        task.text = newText.trim();
        saveTasks();
        displayTasks();
      }
    });

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.className = "delete-btn";

    deleteButton.addEventListener("click", function () {
      tasks = tasks.filter((item) => item.id !== task.id);
      saveTasks();
      displayTasks();
    });

    actions.appendChild(editButton);
    actions.appendChild(deleteButton);

    taskItem.appendChild(checkbox);
    taskItem.appendChild(taskText);
    taskItem.appendChild(actions);

    taskList.appendChild(taskItem);
  });

  updateStats();
}

// Add new task
function addTask() {
  const text = taskInput.value.trim();

  if (text === "") {
    alert("Please enter a task!");
    taskInput.focus();
    return;
  }

  const newTask = {
    id: Date.now(),
    text: text,
    completed: false,
  };

  tasks.push(newTask);

  saveTasks();

  taskInput.value = "";

  displayTasks();
}

// Add button click
addTaskBtn.addEventListener("click", addTask);

// Press Enter to add task
taskInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    addTask();
  }
});

// Search tasks
searchInput.addEventListener("input", displayTasks);

// Filter tasks
filterButtons.forEach((button) => {
  button.addEventListener("click", function () {
    currentFilter = button.dataset.filter;

    filterButtons.forEach((btn) => {
      btn.classList.remove("active");
    });

    button.classList.add("active");

    displayTasks();
  });
});

// Show saved tasks when page opens
displayTasks();
