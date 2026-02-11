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
  tasks.forEach((task) => {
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
      render();
    };

    li.appendChild(btn);
    list.appendChild(li);
  });
}
