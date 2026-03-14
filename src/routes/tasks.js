const express = require('express');
const { getDb } = require('../db');
const { authenticate } = require('../middleware/auth');

const router = express.Router();
router.use(authenticate);

// List tasks for the authenticated user
router.get('/', (req, res) => {
  const db = getDb();
  const tasks = db.prepare('SELECT * FROM tasks WHERE user_id = ? ORDER BY created_at DESC').all(req.userId);
  res.json({ tasks });
});

// Create a new task
router.post('/', (req, res) => {
  const { title, description, priority, due_date } = req.body;
  if (!title) {
    return res.status(400).json({ error: 'Title is required' });
  }

  const db = getDb();
  const result = db.prepare(
    'INSERT INTO tasks (user_id, title, description, priority, due_date) VALUES (?, ?, ?, ?, ?)'
  ).run(req.userId, title, description || null, priority || 'medium', due_date || null);

  const task = db.prepare('SELECT * FROM tasks WHERE id = ?').get(result.lastInsertRowid);
  res.status(201).json({ task });
});

// Update task status
router.patch('/:id', (req, res) => {
  const { status, title, description, priority, due_date } = req.body;
  const db = getDb();

  const task = db.prepare('SELECT * FROM tasks WHERE id = ? AND user_id = ?').get(req.params.id, req.userId);
  if (!task) {
    return res.status(404).json({ error: 'Task not found' });
  }

  db.prepare(
    'UPDATE tasks SET status = ?, title = ?, description = ?, priority = ?, due_date = ? WHERE id = ?'
  ).run(
    status || task.status,
    title || task.title,
    description !== undefined ? description : task.description,
    priority || task.priority,
    due_date !== undefined ? due_date : task.due_date,
    task.id
  );

  const updated = db.prepare('SELECT * FROM tasks WHERE id = ?').get(task.id);
  res.json({ task: updated });
});

// Delete a task
router.delete('/:id', (req, res) => {
  const db = getDb();
  const result = db.prepare('DELETE FROM tasks WHERE id = ? AND user_id = ?').run(req.params.id, req.userId);
  if (result.changes === 0) {
    return res.status(404).json({ error: 'Task not found' });
  }
  res.json({ deleted: true });
});

module.exports = router;
