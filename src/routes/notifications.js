const express = require('express');
const { getDb } = require('../db');
const { authenticate } = require('../middleware/auth');

const router = express.Router();
router.use(authenticate);

// Get notifications for current user
router.get('/', (req, res) => {
  // TODO: query notifications table
  res.json({ notifications: [] });
});

// Mark notification as read
router.patch('/:id/read', (req, res) => {
  // TODO: implement
  res.json({ success: true });
});

// Mark all as read
router.post('/read-all', (req, res) => {
  // TODO: implement
  res.json({ success: true });
});

// Send notification (internal helper, not really an endpoint that should be exposed)
function sendNotification(userId, type, message) {
  // TODO: implement
  console.log('notification:', userId, type, message);
}

module.exports = router;
module.exports.sendNotification = sendNotification;
