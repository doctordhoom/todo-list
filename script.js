let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let filter = "all";

function addTask() {
  let input = document.getElementById("taskInput");

  if (input.value.trim() == "") return;

  tasks.push({ text: input.value, done: false });
  input.value = "";

  showTasks();
}

function toggleTask(i) {
  tasks[i].done = !tasks[i].done;
  showTasks();
}

function deleteTask(i) {
  tasks.splice(i, 1);
  showTasks();
}

function setFilter(type, tab) {
  filter = type;

  document.querySelector(".active").classList.remove("active");
  tab.classList.add("active");

  showTasks();
}

function showTasks() {
  let list = document.getElementById("taskList");
  list.innerHTML = "";

  tasks.forEach(function (task, i) {
    if (filter == "pending" && task.done) return;
    if (filter == "done" && !task.done) return;

    let safeText = task.text.replace(/</g, "&lt;");

    list.innerHTML += `
      <div class="task ${task.done ? "done" : ""}">
        <span onclick="toggleTask(${i})">${safeText}</span>
        <button onclick="deleteTask(${i})">✕</button>
      </div>`;
  });

  if (list.innerHTML == "") {
    list.innerHTML = "<p>nothing here yet 🌸</p>";
  }

  let left = tasks.filter(function (t) { return !t.done; }).length;
  document.getElementById("count").innerText = left + " tasks left";

  localStorage.setItem("tasks", JSON.stringify(tasks));
}

showTasks();
