const express = require('express');
const router = express.Router();
const {
  getAllTasks,
  getTaskById,
  createTask,
  updateTask,
  updateTaskStatus,
  deleteTask,
  deleteCompletedTasks
} = require('../controllers/taskController');

router.route('/')
  .get(getAllTasks)
  .post(createTask)
  .delete(deleteCompletedTasks);

router.route('/:id')
  .get(getTaskById)
  .put(updateTask)
  .delete(deleteTask);

router.patch('/:id/status', updateTaskStatus);

module.exports = router;
