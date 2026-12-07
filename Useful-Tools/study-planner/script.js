// StudySpace stores tasks locally so they remain available in this browser.
const STORAGE_KEY = "studyspace-tasks-v1";
const form = document.querySelector("#taskForm");
const list = document.querySelector("#taskList");
const filter = document.querySelector("#filter");
const emptyState = document.querySelector("#emptyState");
let tasks = loadTasks();

function loadTasks() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}
function saveTasks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}
function updateStats() {
  const completed = tasks.filter(task => task.done).length;
  document.querySelector("#totalCount").textContent = tasks.length;
  document.querySelector("#doneCount").textContent = completed;
  document.querySelector("#remainingCount").textContent = tasks.length - completed;
}
function renderTasks() {
  list.replaceChildren();
  const mode = filter.value;
  const visible = tasks.filter(task => mode === "all" || (mode === "done" ? task.done : !task.done));
  emptyState.hidden = visible.length > 0;
  visible.forEach(task => {
    const item = document.createElement("li");
    item.className = "task-item" + (task.done ? " completed" : "");
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.done;
    checkbox.setAttribute("aria-label", "Mark " + task.title + " complete");
    checkbox.addEventListener("change", () => {
      task.done = checkbox.checked;
      saveTasks();
      renderTasks();
    });
    const copy = document.createElement("div");
    copy.className = "task-copy";
    const title = document.createElement("strong");
    title.textContent = task.title;
    const details = document.createElement("small");
    details.textContent = task.subject + (task.dueDate ? " · Due " + task.dueDate : "");
    const badge = document.createElement("span");
    badge.className = "priority " + task.priority;
    badge.textContent = task.priority;
    const remove = document.createElement("button");
    remove.className = "delete";
    remove.type = "button";
    remove.textContent = "×";
    remove.setAttribute("aria-label", "Delete " + task.title);
    remove.addEventListener("click", () => {
      tasks = tasks.filter(entry => entry.id !== task.id);
      saveTasks();
      renderTasks();
    });
    copy.append(title, details);
    item.append(checkbox, copy, badge, remove);
    list.append(item);
  });
  updateStats();
}
form.addEventListener("submit", event => {
  event.preventDefault();
  const title = document.querySelector("#taskTitle").value.trim();
  const subject = document.querySelector("#subject").value.trim();
  if (!title || !subject) return;
  tasks.unshift({
    id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
    title,
    subject,
    dueDate: document.querySelector("#dueDate").value,
    priority: document.querySelector("#priority").value,
    done: false
  });
  saveTasks();
  form.reset();
  renderTasks();
  document.querySelector("#taskTitle").focus();
});
filter.addEventListener("change", renderTasks);
document.querySelector("#clearDone").addEventListener("click", () => {
  tasks = tasks.filter(task => !task.done);
  saveTasks();
  renderTasks();
});
renderTasks();