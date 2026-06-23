const { Low } = require('lowdb');
const { JSONFile } = require('lowdb/node');
const { v4: uuidv4 } = require('uuid');

class TaskStore {
  constructor(filePath) {
    const adapter = new JSONFile(filePath);
    this.db = new Low(adapter);
  }

  async init() {
    await this.db.read();
    this.db.data ||= { tasks: [] };
    await this.db.write();
  }

  async getTasks(filters = {}) {
    await this.init();
    let tasks = this.db.data.tasks;
    if (filters.status) tasks = tasks.filter((task) => task.status === filters.status);
    if (filters.priority) tasks = tasks.filter((task) => task.priority === filters.priority);
    if (filters.category) tasks = tasks.filter((task) => task.category === filters.category);
    return tasks;
  }

  async createTask(task) {
    await this.init();
    const newTask = {
      id: uuidv4(),
      title: task.title || 'Untitled task',
      description: task.description || '',
      status: task.status || 'backlog',
      priority: task.priority || task.meta?.priority || 'medium',
      category: task.category || task.meta?.category || 'General',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      meta: task.meta || {},
    };
    this.db.data.tasks.push(newTask);
    await this.db.write();
    return newTask;
  }

  async updateTask(id, changes) {
    await this.init();
    const task = this.db.data.tasks.find((item) => item.id === id);
    if (!task) return null;
    Object.assign(task, changes, { updatedAt: new Date().toISOString() });
    await this.db.write();
    return task;
  }

  async deleteTask(id) {
    await this.init();
    const index = this.db.data.tasks.findIndex((item) => item.id === id);
    if (index === -1) return false;
    this.db.data.tasks.splice(index, 1);
    await this.db.write();
    return true;
  }
}

module.exports = { TaskStore };
