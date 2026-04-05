import { create } from 'zustand';

import * as api from '../api';

export type DoseStatus = 'taken' | 'missed' | 'pending';

export interface User {
  id: string;
  name: string;
  profilePic: string;
}

export interface Medication {
  id: string;
  userId: string;
  name: string;
  dosage: string;
  color: string;
  icon: string;
  instructions: string;
  stock: number;
}

export interface Schedule {
  id: string;
  medicationId: string;
  time: string; // HH:mm
  status: DoseStatus;
  date: string; // YYYY-MM-DD
}

export interface Alert {
  id: string;
  timestamp: string;
  message: string;
  type: 'warning' | 'info' | 'error';
  read: boolean;
}


interface StoreState {
  users: User[];
  medications: Medication[];
  schedules: Schedule[];
  alerts: Alert[];
  settings: {
    darkMode: boolean;
    reminderInterval: number; // minutes
    gracePeriod: number; // minutes
  };

  // Async actions
  fetchSchedules: () => Promise<void>;
  fetchUsers: () => Promise<void>;
  fetchAlerts: () => Promise<void>;

  // Actions
  addMedication: (med: Omit<Medication, 'id'>) => void;
  updateMedication: (id: string, med: Partial<Medication>) => void;
  deleteMedication: (id: string) => void;
  markDose: (scheduleId: string, status: DoseStatus) => void;
  addAlert: (alert: Omit<Alert, 'id' | 'read' | 'timestamp'>) => void;
  markAlertRead: (id: string) => void;
  toggleDarkMode: () => void;
}



// --- Dark mode persistence helpers ---
const DARK_MODE_KEY = 'medibox-dark-mode';
function getInitialDarkMode(): boolean {
  const stored = localStorage.getItem(DARK_MODE_KEY);
  if (stored === null) return true; // default to dark
  return stored === 'true';
}

function setTailwindDarkClass(enabled: boolean) {
  if (enabled) {
    document.documentElement.classList.add('dark');
  } else {
    document.documentElement.classList.remove('dark');
  }
}


// --- LocalStorage Persistence Helpers ---
const LS_MEDICATIONS = 'medibox-medications';
const LS_SCHEDULES = 'medibox-schedules';
const LS_ALERTS = 'medibox-alerts';

function load<T>(key: string, fallback: T): T {
  try {
    const val = localStorage.getItem(key);
    return val ? JSON.parse(val) : fallback;
  } catch {
    return fallback;
  }
}
function save<T>(key: string, value: T) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {}
}

export const useStore = create<StoreState>((set, get) => {
  const initialDarkMode = getInitialDarkMode();
  setTailwindDarkClass(initialDarkMode);
  return {
    users: [],
    medications: load<Medication[]>(LS_MEDICATIONS, []),
    schedules: load<Schedule[]>(LS_SCHEDULES, []),
    alerts: load<Alert[]>(LS_ALERTS, []),
    settings: {
      darkMode: initialDarkMode,
      reminderInterval: 15,
      gracePeriod: 30,
    },

    fetchSchedules: async () => {
      const data = await api.getSchedule();
      set({ schedules: data });
      save(LS_SCHEDULES, data);
    },
    fetchUsers: async () => {
      const data = await api.getUsers();
      set({ users: data });
    },
    fetchAlerts: async () => {
      const data = await api.getAlerts();
      set({ alerts: data });
      save(LS_ALERTS, data);
    },

    addMedication: (med) => set((state) => {
      const newMed = { ...med, id: `m${Date.now()}` };
      const medications = [...state.medications, newMed];
      save(LS_MEDICATIONS, medications);
      return { medications };
    }),
    updateMedication: (id, med) => set((state) => {
      const medications = state.medications.map(m => m.id === id ? { ...m, ...med } : m);
      save(LS_MEDICATIONS, medications);
      return { medications };
    }),
    deleteMedication: (id) => set((state) => {
      const medications = state.medications.filter(m => m.id !== id);
      const schedules = state.schedules.filter(s => s.medicationId !== id);
      save(LS_MEDICATIONS, medications);
      save(LS_SCHEDULES, schedules);
      return { medications, schedules };
    }),
    markDose: (scheduleId, status) => set((state) => {
      const schedules = state.schedules.map(s => s.id === scheduleId ? { ...s, status } : s);
      save(LS_SCHEDULES, schedules);
      return { schedules };
    }),
    addAlert: (alert) => set((state) => {
      const newAlert = { ...alert, id: `a${Date.now()}`, read: false, timestamp: new Date().toISOString() };
      const alerts = [newAlert, ...state.alerts];
      save(LS_ALERTS, alerts);
      return { alerts };
    }),
    markAlertRead: (id) => set((state) => {
      const alerts = state.alerts.map(a => a.id === id ? { ...a, read: true } : a);
      save(LS_ALERTS, alerts);
      return { alerts };
    }),
    toggleDarkMode: () => set((state) => {
      const enabled = !state.settings.darkMode;
      localStorage.setItem(DARK_MODE_KEY, String(enabled));
      setTailwindDarkClass(enabled);
      return {
        settings: { ...state.settings, darkMode: enabled }
      };
    })
  };
});
