let tasks = [];
let id = 0;

const taskForm = document.getElementById("taskForm");
const pendingContainer = document.getElementById("pendingTasks");
const completedContainer = document.getElementById("completedTasks");

taskForm.addEventListener("submit", function (e) {
  e.preventDefault();
  const title = document.getElementById("title").value.trim();
  const description = document.getElementById("description").value.trim();
  if (!title || !description) return;

  const task = {
    id: id++,
    title,
    description,
    completed: false,
    createdAt: new Date().toLocaleString(),
    completedAt: null,
  };
  tasks.push(task);
  taskForm.reset();
  renderTasks();
});

function renderTasks() {
  pendingContainer.innerHTML = "";
  completedContainer.innerHTML = "";

  tasks.forEach((task) => {
    const row = document.createElement("div");
    row.className = "task-row" + (task.completed ? " completed" : "");
    row.innerHTML = `
      <div style="flex: 1">${task.title}</div>
      <div style="flex: 1">${task.description}</div>
      <div style="width: 100px; text-align: right">
        ${!task.completed ? `<button class='btn-complete' onclick='completeTask(${task.id})'>✓</button>` : ""}
        <button class='btn-edit' onclick='editTask(${task.id})'>✎</button>
        <button class='btn-delete' onclick='deleteTask(${task.id})'>X</button>
      </div>
    `;

    if (task.completed) {
      completedContainer.appendChild(row);
    } else {
      pendingContainer.appendChild(row);
    }
  });
}

function completeTask(id) {
  const task = tasks.find((t) => t.id === id);
  task.completed = true;
  task.completedAt = new Date().toLocaleString();
  renderTasks();
}

function editTask(id) {
  const task = tasks.find((t) => t.id === id);
  const newTitle = prompt("Edit title", task.title);
  const newDesc = prompt("Edit description", task.description);
  if (newTitle !== null && newDesc !== null) {
    task.title = newTitle.trim() || task.title;
    task.description = newDesc.trim() || task.description;
    renderTasks();
  }
}

function deleteTask(id) {
  tasks = tasks.filter((t) => t.id !== id);
  renderTasks();
}
