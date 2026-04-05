// Simple Express backend for MediBox
// How to run:
// 1. npm install
// 2. node server.js

const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// Mock data
const mockSchedule = [
  {
    id: 's1',
    medicationId: 'm1',
    time: '08:00',
    status: 'pending',
    date: '2026-04-05',
  },
  {
    id: 's2',
    medicationId: 'm2',
    time: '13:00',
    status: 'taken',
    date: '2026-04-05',
  },
];

const mockUsers = [
  {
    id: 'u1',
    name: 'Martha Stewart',
    profilePic: 'https://i.pravatar.cc/150?u=martha',
  },
];

// Routes
app.get('/api/schedule', (req, res) => {
  res.json(mockSchedule);
});

app.get('/api/users', (req, res) => {
  res.json(mockUsers);
});

app.post('/api/alerts', (req, res) => {
  // Simulate alert received
  res.json({ success: true, alert: req.body });
});

app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});
