import { authAPI } from './api';

export const authService = {
  login: async (email, password) => {
    const response = await authAPI.login(email, password);
    return response.data;
  },

  register: async (name, email, password) => {
    const response = await authAPI.register(name, email, password);
    return response.data;
  },

  verifyToken: async (token) => {
    const response = await authAPI.verifyToken(token);
    return response.data;
  },

  logout: () => {
    localStorage.removeItem('token');
  }
};