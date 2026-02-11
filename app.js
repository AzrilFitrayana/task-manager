const form = document.getElementById("taskForm");
const input = document.getElementById("taskInput");
const list = document.getElementById("taskList");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";

if (localStorage.getItem("darkMode") === "true") {
  document.body.classList.add("dark");
}

document.getElementById("darkToggle").addEventListener("click", () => {
  const isDark = document.body.classList.toggle("dark");
  localStorage.setItem("darkMode", isDark);
});

document.querySelectorAll(".filters button").forEach((button) => {
  // Set initial active state
  if (button.getAttribute("data-filter") === currentFilter) {
    button.classList.add("active");
  }

  button.addEventListener("click", () => {
    currentFilter = button.getAttribute("data-filter");

    document
      .querySelectorAll(".filters button")
      .forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");

    render();
  });
});

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

form.addEventListener("submit", (e) => {
  e.preventDefault();

  tasks.push({
    id: Date.now(),
    text: input.value,
    completed: false,
  });

  input.value = "";
  saveTasks();
  render();
});

function render() {
  list.innerHTML = "";

  const filteredTasks = tasks.filter((task) => {
    if (currentFilter === "active") return !task.completed;
    if (currentFilter === "completed") return task.completed;
    return true;
  });

  filteredTasks.forEach((task) => {
    const li = document.createElement("li");

    const textSpan = document.createElement("span");
    textSpan.textContent = task.text;
    textSpan.style.flex = "1";
    if (task.completed) {
      textSpan.classList.add("completed");
    }

    li.addEventListener("click", () => {
      task.completed = !task.completed;
      textSpan.classList.toggle("completed");
      saveTasks();
      if (currentFilter !== "all") render();
    });

    li.appendChild(textSpan);

    const btn = document.createElement("button");
    btn.textContent = "❌";
    btn.style.cursor = "pointer";
    btn.style.border = "none";
    btn.style.background = "transparent";
    btn.style.fontSize = "16px";

    btn.onclick = (e) => {
      e.stopPropagation();
      tasks = tasks.filter((t) => t.id !== task.id);
      saveTasks();
      render();
    };

    li.appendChild(btn);
    list.appendChild(li);
  });
}

render();
