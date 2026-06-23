const { TaskStore } = require('./taskStore');
const path = require('path');

(async () => {
  const store = new TaskStore(path.join(__dirname, '..', 'data', 'tasks.json'));
  await store.init();
  const created = await store.createTask({ title: 'Test task', description: 'Run test for the system' });
  console.log('Created:', created);
  const tasks = await store.getTasks();
  console.log('All tasks:', tasks.length);
})();
