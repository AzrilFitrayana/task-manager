const form = document.getElementById("taskForm");
const input = document.getElementById("taskInput");
const list = document.getElementById("taskList");

let tasks = [];

form.addEventListener("submit", e => {
  e.preventDefault();

  tasks.push({
    id: Date.now(),
    text: input.value,
    completed: false
  });

  input.value = "";
  render();
});
