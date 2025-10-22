// === THEME TOGGLE ===
const themeToggle = document.getElementById("theme-toggle");
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  themeToggle.textContent = document.body.classList.contains("dark") ? "☀️" : "🌙";
  localStorage.setItem("theme", document.body.classList.contains("dark") ? "dark" : "light");
});
if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
  themeToggle.textContent = "☀️";
}

// === TABS ===
const tabs = document.querySelectorAll(".tab");
const contents = document.querySelectorAll(".tab-content");
tabs.forEach(tab => {
  tab.addEventListener("click", () => {
    tabs.forEach(t => t.classList.remove("active"));
    contents.forEach(c => c.classList.remove("active"));
    tab.classList.add("active");
    document.getElementById(tab.dataset.tab).classList.add("active");
  });
});

// === LOCAL STORAGE HELPERS ===
function saveData(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
}
function loadData(key) {
  return JSON.parse(localStorage.getItem(key)) || [];
}

// === TASKS ===
const addTaskBtn = document.getElementById("add-task-btn");
const taskInput = document.getElementById("task-input");
const taskList = document.getElementById("task-list");

let tasks = loadData("tasks");
renderTasks();

addTaskBtn.addEventListener("click", () => {
  const text = taskInput.value.trim();
  if (!text) return;
  tasks.push({ text, completed: false });
  saveData("tasks", tasks);
  renderTasks();
  taskInput.value = "";
});

function renderTasks() {
  taskList.innerHTML = "";
  tasks.forEach((task, i) => {
    const li = document.createElement("li");
    li.textContent = task.text;
    if (task.completed) li.classList.add("completed");
    li.addEventListener("click", () => {
      task.completed = !task.completed;
      saveData("tasks", tasks);
      renderTasks();
    });
    const del = document.createElement("button");
    del.textContent = "❌";
    del.addEventListener("click", e => {
      e.stopPropagation();
      tasks.splice(i, 1);
      saveData("tasks", tasks);
      renderTasks();
    });
    li.appendChild(del);
    taskList.appendChild(li);
  });
}

// === REMINDERS ===
const addReminderBtn = document.getElementById("add-reminder-btn");
const reminderInput = document.getElementById("reminder-input");
const reminderTime = document.getElementById("reminder-time");
const reminderList = document.getElementById("reminder-list");
const reminderSound = document.getElementById("reminder-sound");

let reminders = loadData("reminders");
renderReminders();

addReminderBtn.addEventListener("click", () => {
  const text = reminderInput.value.trim();
  const time = reminderTime.value;
  if (!text || !time) return;
  reminders.push({ text, time });
  saveData("reminders", reminders);
  setReminderAlert(text, time);
  renderReminders();
  reminderInput.value = "";
  reminderTime.value = "";
});

function renderReminders() {
  reminderList.innerHTML = "";
  reminders.forEach((reminder, i) => {
    const li = document.createElement("li");
    li.textContent = `${reminder.text} — ${new Date(reminder.time).toLocaleString()}`;
    const del = document.createElement("button");
    del.textContent = "❌";
    del.addEventListener("click", () => {
      reminders.splice(i, 1);
      saveData("reminders", reminders);
      renderReminders();
    });
    li.appendChild(del);
    reminderList.appendChild(li);
    setReminderAlert(reminder.text, reminder.time);
  });
}

function setReminderAlert(text, time) {
  const delay = new Date(time).getTime() - new Date().getTime();
  if (delay > 0) {
    setTimeout(() => {
      alert(`🔔 Reminder: ${text}`);
      reminderSound.play();
    }, delay);
  }
}

// === CHECKLIST ===
const addChecklistBtn = document.getElementById("add-checklist-btn");
const checklistInput = document.getElementById("checklist-input");
const checklistList = document.getElementById("checklist-list");

let checklist = loadData("checklist");
renderChecklist();

addChecklistBtn.addEventListener("click", () => {
  const text = checklistInput.value.trim();
  if (!text) return;
  checklist.push({ text, done: false });
  saveData("checklist", checklist);
  renderChecklist();
  checklistInput.value = "";
});

function renderChecklist() {
  checklistList.innerHTML = "";
  checklist.forEach((item, i) => {
    const li = document.createElement("li");
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = item.done;
    const label = document.createElement("span");
    label.textContent = item.text;
    if (item.done) label.classList.add("completed");

    checkbox.addEventListener("change", () => {
      item.done = checkbox.checked;
      saveData("checklist", checklist);
      renderChecklist();
    });

    const del = document.createElement("button");
    del.textContent = "❌";
    del.addEventListener("click", () => {
      checklist.splice(i, 1);
      saveData("checklist", checklist);
      renderChecklist();
    });

    li.appendChild(checkbox);
    li.appendChild(label);
    li.appendChild(del);
    checklistList.appendChild(li);
  });
}
