export const getAlerts = async () => {
  try {
    const res = await axios.get(`${API_BASE}/alerts`);
    return res.data;
  } catch (err) {
    throw err;
  }
};
// src/api/index.ts
// Basic API functions for MediBox
import axios from 'axios';

const API_BASE = 'http://localhost:5000/api'; // Change as needed


export const getSchedule = async () => {
  try {
    const res = await axios.get(`${API_BASE}/schedule`);
    return res.data;
  } catch (err) {
    // Fallback mock data if backend is down
    console.error('API getSchedule failed, using mock data:', err);
    return [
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
  }
};


export const getUsers = async () => {
  try {
    const res = await axios.get(`${API_BASE}/users`);
    return res.data;
  } catch (err) {
    // Fallback mock data if backend is down
    console.error('API getUsers failed, using mock data:', err);
    return [
      {
        id: 'u1',
        name: 'Martha Stewart',
        profilePic: 'https://i.pravatar.cc/150?u=martha',
      },
    ];
  }
};


export const sendAlert = async (alert: { message: string; type: string }) => {
  try {
    const res = await axios.post(`${API_BASE}/alerts`, alert);
    return res.data;
  } catch (err) {
    // Fallback mock response
    console.error('API sendAlert failed, using mock response:', err);
    return { success: true, alert };
  }
};
