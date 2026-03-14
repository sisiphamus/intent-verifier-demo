const express = require('express');
const { initDb } = require('./db');
const authRoutes = require('./routes/auth');
const taskRoutes = require('./routes/tasks');
const sharingRoutes = require('./routes/sharing');
const notificationRoutes = require('./routes/notifications');
const searchRoutes = require('./routes/search');

const app = express();
app.use(express.json());

initDb();

app.use('/api/auth', authRoutes);
app.use('/api/tasks', taskRoutes);
app.use('/api/tasks', sharingRoutes);
app.use('/api/notifications', notificationRoutes);
app.use('/api/search', searchRoutes);

app.get('/health', (req, res) => res.json({ status: 'ok' }));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`TaskFlow API running on port ${PORT}`));
