const form = document.getElementById('task-form');
const titleInput = document.getElementById('task-title');
const descInput = document.getElementById('task-desc');
const taskList = document.getElementById('task-list');
const filterStatus = document.getElementById('filter-status');
const filterPriority = document.getElementById('filter-priority');
const refreshBtn = document.getElementById('refresh-btn');

async function fetchTasks() {
  const params = new URLSearchParams();
  if (filterStatus.value) params.append('status', filterStatus.value);
  if (filterPriority.value) params.append('priority', filterPriority.value);
  const response = await fetch(`/api/tasks?${params.toString()}`);
  return await response.json();
}

function renderTasks(tasks) {
  taskList.innerHTML = '';
  if (!tasks.length) {
    taskList.innerHTML = '<p>No tasks found yet. Add one to get started.</p>';
    return;
  }
  tasks.forEach((task) => {
    const card = document.createElement('article');
    card.className = 'task-card';
    card.innerHTML = `
      <h3>${task.title}</h3>
      <p>${task.description || 'No description provided.'}</p>
      <div class="task-pill">Status: ${task.status}</div>
      <div class="task-pill">Priority: ${task.priority}</div>
      <div class="task-pill">Category: ${task.category}</div>
      <div class="task-pill">Effort: ${task.meta?.effort || 1}</div>
      <div class="task-actions">
        <button data-action="next" data-id="${task.id}">Move next</button>
        <button data-action="delete" data-id="${task.id}">Delete</button>
      </div>
    `;
    taskList.appendChild(card);
  });
}

async function loadTasks() {
  const tasks = await fetchTasks();
  renderTasks(tasks);
}

async function updateTask(id, changes) {
  await fetch(`/api/tasks/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(changes),
  });
  await loadTasks();
}

async function deleteTask(id) {
  await fetch(`/api/tasks/${id}`, { method: 'DELETE' });
  await loadTasks();
}

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const newTask = {
    title: titleInput.value.trim(),
    description: descInput.value.trim(),
  };
  await fetch('/api/tasks', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(newTask),
  });
  form.reset();
  await loadTasks();
});

taskList.addEventListener('click', async (event) => {
  const button = event.target.closest('button[data-action]');
  if (!button) return;
  const id = button.dataset.id;
  if (button.dataset.action === 'delete') {
    await deleteTask(id);
  } else if (button.dataset.action === 'next') {
    const taskStatus = button.closest('.task-card').querySelector('.task-pill').textContent.split(': ')[1];
    const nextStatus = taskStatus === 'backlog' ? 'in-progress' : taskStatus === 'in-progress' ? 'done' : 'done';
    await updateTask(id, { status: nextStatus });
  }
});

refreshBtn.addEventListener('click', loadTasks);
filterStatus.addEventListener('change', loadTasks);
filterPriority.addEventListener('change', loadTasks);

loadTasks();
