const express = require('express');
const path = require('path');
const { TaskStore } = require('./taskStore');
const { suggestTaskMeta } = require('./taskAI');

const app = express();
const port = process.env.PORT || 4000;
const store = new TaskStore(path.join(__dirname, '..', 'data', 'tasks.json'));

app.use(express.json());
app.use(express.static(path.join(__dirname, '..', 'public')));

app.get('/api/tasks', async (req, res) => {
  const filters = {
    status: req.query.status,
    priority: req.query.priority,
    category: req.query.category,
  };
  const tasks = await store.getTasks(filters);
  res.json(tasks);
});

app.post('/api/tasks', async (req, res) => {
  const task = req.body;
  task.meta = suggestTaskMeta(task.title || task.description || '');
  const saved = await store.createTask(task);
  res.status(201).json(saved);
});

app.put('/api/tasks/:id', async (req, res) => {
  const updated = await store.updateTask(req.params.id, req.body);
  if (!updated) {
    return res.status(404).json({ error: 'Task not found' });
  }
  res.json(updated);
});

app.delete('/api/tasks/:id', async (req, res) => {
  const removed = await store.deleteTask(req.params.id);
  if (!removed) {
    return res.status(404).json({ error: 'Task not found' });
  }
  res.json({ success: true });
});

app.listen(port, () => {
  console.log(`Task Management System running at http://localhost:${port}`);
});
