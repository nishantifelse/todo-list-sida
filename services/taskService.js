const Task = require('../models/Task');

class TaskService {
  constructor() {
    this.tasks = [];
    this.nextId = 1;
  }

  getAllTasks(completedFilter) {
    if (completedFilter !== undefined) {
      const isCompleted = completedFilter === 'true';
      const filteredTasks = this.tasks.filter(task => task.completed === isCompleted);
      return { 
        count: filteredTasks.length,
        tasks: filteredTasks 
      };
    }
    
    return { 
      count: this.tasks.length,
      tasks: this.tasks 
    };
  }

  getTaskById(id) {
    return this.tasks.find(task => task.id === parseInt(id));
  }

  createTask(title, description = '') {
    const task = new Task(this.nextId++, title, description);
    this.tasks.push(task);
    return task;
  }

  updateTask(id, updates) {
    const task = this.getTaskById(id);
    
    if (!task) {
      return null;
    }
    
    if (updates.title !== undefined) task.title = updates.title;
    if (updates.description !== undefined) task.description = updates.description;
    if (updates.completed !== undefined) task.completed = updates.completed;
    task.updatedAt = new Date().toISOString();
    
    return task;
  }

  markAsComplete(id) {
    const task = this.getTaskById(id);
    
    if (!task) {
      return null;
    }
    
    task.completed = true;
    task.updatedAt = new Date().toISOString();
    return task;
  }

  markAsIncomplete(id) {
    const task = this.getTaskById(id);
    
    if (!task) {
      return null;
    }
    
    task.completed = false;
    task.updatedAt = new Date().toISOString();
    return task;
  }

  deleteTask(id) {
    const taskIndex = this.tasks.findIndex(task => task.id === parseInt(id));
    
    if (taskIndex === -1) {
      return null;
    }
    
    return this.tasks.splice(taskIndex, 1)[0];
  }

  deleteAllTasks() {
    const count = this.tasks.length;
    this.tasks = [];
    this.nextId = 1;
    return count;
  }
}

module.exports = new TaskService();