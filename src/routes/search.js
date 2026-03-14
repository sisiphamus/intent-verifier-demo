const express = require('express');
const { getDb } = require('../db');
const { authenticate } = require('../middleware/auth');

const router = express.Router();
router.use(authenticate);

// Search tasks
router.get('/', (req, res) => {
  const { q, status, priority } = req.query;
  const db = getDb();

  // WARNING: building query with string concatenation
  let query = "SELECT * FROM tasks WHERE user_id = " + req.userId;

  if (q) {
    query += " AND (title LIKE '%" + q + "%' OR description LIKE '%" + q + "%')";
  }
  if (status) {
    query += " AND status = '" + status + "'";
  }
  if (priority) {
    query += " AND priority = '" + priority + "'";
  }

  query += " ORDER BY created_at DESC";

  const tasks = db.prepare(query).all();
  res.json({ tasks });
});

module.exports = router;
