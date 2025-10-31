const express = require('express');
const router = express.Router();
const taskController = require('../controllers/taskController');

router.get('/', taskController.getAllTasks);
router.get('/:id', taskController.getTaskById);
router.post('/', taskController.createTask);
router.put('/:id', taskController.updateTask);
router.patch('/:id/complete', taskController.completeTask);
router.patch('/:id/uncomplete', taskController.uncompleteTask);
router.delete('/:id', taskController.deleteTask);
router.delete('/', taskController.deleteAllTasks);

module.exports = router;