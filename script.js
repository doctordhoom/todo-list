const form = document.getElementById("task-form");
const input = document.getElementById("task-input");
const taskList = document.getElementById("task-list");
const emptyState = document.getElementById("empty-state");
const taskCount = document.getElementById("task-count");
const clearCompletedButton = document.getElementById("clear-completed");
const todayLabel = document.getElementById("today");

let tasks = [];

try {
  const savedTasks = JSON.parse(localStorage.getItem("little-list-tasks") || "[]");
  if (Array.isArray(savedTasks)) tasks = savedTasks;
} catch {
  tasks = [];
}

todayLabel.textContent = new Intl.DateTimeFormat(undefined, {
  weekday: "long",
  month: "long",
  day: "numeric"
}).format(new Date());

function saveTasks() {
  try {
    localStorage.setItem("little-list-tasks", JSON.stringify(tasks));
  } catch {
    // The list remains usable if browser storage is unavailable.
  }
}

function renderTasks() {
  taskList.replaceChildren();

  tasks.forEach((task, index) => {
    const item = document.createElement("li");
    item.className = `task-item${task.completed ? " is-complete" : ""}`;

    const toggle = document.createElement("button");
    toggle.className = "task-toggle";
    toggle.type = "button";
    toggle.setAttribute("aria-label", task.completed ? `Mark ${task.text} incomplete` : `Complete ${task.text}`);
    toggle.setAttribute("aria-pressed", String(task.completed));
    toggle.addEventListener("click", () => {
      tasks[index].completed = !tasks[index].completed;
      saveTasks();
      renderTasks();
    });

    const text = document.createElement("span");
    text.className = "task-text";
    text.textContent = task.text;

    const remove = document.createElement("button");
    remove.className = "delete-button";
    remove.type = "button";
    remove.textContent = "×";
    remove.setAttribute("aria-label", `Delete ${task.text}`);
    remove.addEventListener("click", () => {
      tasks.splice(index, 1);
      saveTasks();
      renderTasks();
    });

    item.append(toggle, text, remove);
    taskList.append(item);
  });

  const remaining = tasks.filter((task) => !task.completed).length;
  emptyState.hidden = tasks.length > 0;
  taskCount.textContent = `${remaining} ${remaining === 1 ? "thing" : "things"} to do`;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = input.value.trim();
  if (!text) {
    input.focus();
    return;
  }

  tasks.push({ text, completed: false });
  saveTasks();
  renderTasks();
  input.value = "";
  input.focus();
});

clearCompletedButton.addEventListener("click", () => {
  tasks = tasks.filter((task) => !task.completed);
  saveTasks();
  renderTasks();
});

renderTasks();
