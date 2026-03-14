const express = require('express');
const { getDb } = require('../db');
const { authenticate } = require('../middleware/auth');

const router = express.Router();
router.use(authenticate);

// Share a task with another user by email
router.post('/:taskId/share', (req, res) => {
  const { email } = req.body;
  const db = getDb();

  // Check task belongs to user
  const task = db.prepare('SELECT * FROM tasks WHERE id = ? AND user_id = ?').get(req.params.taskId, req.userId);
  if (!task) {
    return res.status(404).json({ error: 'Task not found' });
  }

  // Find target user
  const targetUser = db.prepare('SELECT id FROM users WHERE email = ?').get(email);
  if (!targetUser) {
    return res.status(404).json({ error: 'User not found' });
  }

  // Insert share record
  db.prepare('INSERT INTO task_shares (task_id, shared_with_user_id, shared_by_user_id) VALUES (?, ?, ?)').run(
    task.id, targetUser.id, req.userId
  );

  res.json({ shared: true });
});

// List tasks shared with me
router.get('/shared-with-me', (req, res) => {
  // TODO: implement this
  res.json({ tasks: [] });
});

// Revoke sharing
router.delete('/:taskId/share/:userId', (req, res) => {
  // TODO: implement
});

module.exports = router;
