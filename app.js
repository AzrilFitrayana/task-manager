const form = document.getElementById("taskForm");
const input = document.getElementById("taskInput");
const list = document.getElementById("taskList");

let tasks = [];

document.getElementById("darkToggle").addEventListener("click", () => {
  document.body.classList.toggle("dark");
});

form.addEventListener("submit", (e) => {
  e.preventDefault();

  tasks.push({
    id: Date.now(),
    text: input.value,
    completed: false,
  });

  input.value = "";
  render();
});

function render() {
  list.innerHTML = "";
  tasks.forEach(task => {
    const li = document.createElement("li");
    li.textContent = task.text;

    li.addEventListener("click", () => {
      task.completed = !task.completed;
      li.classList.toggle("completed");
    });

    list.appendChild(li);
  });
}

