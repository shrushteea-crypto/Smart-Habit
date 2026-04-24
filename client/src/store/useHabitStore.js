import { create } from 'zustand';
import api from '../api/api';
import { format } from 'date-fns';

const useHabitStore = create((set, get) => ({
  habits: [],
  loading: false,
  error: null,
  reminders: [],

  fetchHabits: async () => {
    set({ loading: true });
    try {
      const response = await api.get('/habits');
      set({ habits: response.data, loading: false });
      get().checkReminders();
    } catch (err) {
      set({ error: 'Failed to fetch habits', loading: false });
    }
  },

  addHabit: async (habitData) => {
    try {
      const response = await api.post('/habits', habitData);
      set((state) => ({ habits: [...state.habits, response.data] }));
      get().fetchHabits(); // Refresh with stats
    } catch (err) {
      set({ error: 'Failed to add habit' });
    }
  },

  deleteHabit: async (id) => {
    try {
      await api.delete(`/habits/${id}`);
      set((state) => ({ habits: state.habits.filter((h) => h._id !== id) }));
    } catch (err) {
      set({ error: 'Failed to delete habit' });
    }
  },

  toggleHabit: async (id, completed) => {
    const today = format(new Date(), 'yyyy-MM-dd');
    try {
      await api.post(`/habits/${id}/log`, { date: today, completed });
      get().fetchHabits(); // Refresh all stats
    } catch (err) {
      set({ error: 'Failed to log habit' });
    }
  },

  checkReminders: () => {
    const pending = get().habits.filter(h => !h.isCompletedToday);
    set({ reminders: pending });
    
    // Browser Notification logic
    const lastNotified = localStorage.getItem('last_notification_date');
    const today = format(new Date(), 'yyyy-MM-dd');
    
    if (pending.length > 0 && lastNotified !== today && Notification.permission === 'granted') {
      new Notification('Smart Habit Reminder', {
        body: `You have ${pending.length} habits pending for today!`,
        icon: '/vite.svg'
      });
      localStorage.setItem('last_notification_date', today);
    }
  }
}));

export default useHabitStore;
