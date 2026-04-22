import { create } from 'zustand';

const useAuthStore = create((set) => ({
  user: null,
  token: null,
  isAuthenticated: false,

  login: (userData, token) => {
    localStorage.setItem('batchwise_token', token);
    localStorage.setItem('batchwise_user', JSON.stringify(userData));
    set({ user: userData, token, isAuthenticated: true });
  },

  logout: () => {
    localStorage.removeItem('batchwise_token');
    localStorage.removeItem('batchwise_user');
    set({ user: null, token: null, isAuthenticated: false });
  },

  loadFromStorage: () => {
    const token = localStorage.getItem('batchwise_token');
    const userStr = localStorage.getItem('batchwise_user');
    if (token && userStr) {
      try {
        const user = JSON.parse(userStr);
        set({ user, token, isAuthenticated: true });
      } catch (error) {
        set({ user: null, token: null, isAuthenticated: false });
      }
    }
  },

  setUser: (userData) => {
    localStorage.setItem('batchwise_user', JSON.stringify(userData));
    set({ user: userData });
  }
}));

export default useAuthStore;
