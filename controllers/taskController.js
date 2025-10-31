const TaskService = require('../services/taskService');

class TaskController {
  getAllTasks(req, res) {
    const { completed } = req.query;
    const result = TaskService.getAllTasks(completed);
    res.json(result);
  }

  getTaskById(req, res) {
    const task = TaskService.getTaskById(req.params.id);
    
    if (!task) {
      return res.status(404).json({ error: 'Task not found' });
    }
    
    res.json(task);
  }

  createTask(req, res) {
    const { title, description } = req.body;
    
    if (!title) {
      return res.status(400).json({ error: 'Title is required' });
    }
    
    const newTask = TaskService.createTask(title, description);
    res.status(201).json(newTask);
  }

  updateTask(req, res) {
    const { title, description, completed } = req.body;
    const task = TaskService.updateTask(req.params.id, { title, description, completed });
    
    if (!task) {
      return res.status(404).json({ error: 'Task not found' });
    }
    
    res.json(task);
  }

  completeTask(req, res) {
    const task = TaskService.markAsComplete(req.params.id);
    
    if (!task) {
      return res.status(404).json({ error: 'Task not found' });
    }
    
    res.json(task);
  }

  uncompleteTask(req, res) {
    const task = TaskService.markAsIncomplete(req.params.id);
    
    if (!task) {
      return res.status(404).json({ error: 'Task not found' });
    }
    
    res.json(task);
  }

  deleteTask(req, res) {
    const deletedTask = TaskService.deleteTask(req.params.id);
    
    if (!deletedTask) {
      return res.status(404).json({ error: 'Task not found' });
    }
    
    res.json({ 
      message: 'Task deleted successfully',
      task: deletedTask 
    });
  }

  deleteAllTasks(req, res) {
    const count = TaskService.deleteAllTasks();
    res.json({ 
      message: `Deleted ${count} task(s)`,
      count 
    });
  }
}

module.exports = new TaskController();