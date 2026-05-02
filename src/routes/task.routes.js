const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/auth.middleware');
const requireRole = require('../middleware/rbac.middleware');
const {
  getTasks,
  createTask,
  updateTask,
  deleteTask
} = require('../controllers/task.controller');

router.use(authMiddleware);

router.get('/', getTasks);
router.post('/', requireRole(['admin']), createTask);
router.put('/:id', updateTask);
router.delete('/:id', requireRole(['admin']), deleteTask);

module.exports = router;
