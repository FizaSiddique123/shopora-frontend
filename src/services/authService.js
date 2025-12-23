/**
 * Authentication Service
 * 
 * PROBLEM IT SOLVES: Encapsulates all authentication API calls.
 * Keeps API logic separate from components and Redux.
 * 
 * REAL-WORLD: Service layer pattern is standard because:
 * - Components don't need to know API details
 * - Easy to change API implementation
 * - Reusable across components
 * - Easier to test
 */

import api from './api';

const authService = {
  /**
   * Register new user
   */
  register: async (userData) => {
    return await api.post('/auth/signup', userData);
  },

  /**
   * Login user
   */
  login: async (credentials) => {
    return await api.post('/auth/login', credentials);
  },

  /**
   * Get current logged in user
   */
  getCurrentUser: async () => {
    return await api.get('/auth/me');
  },

  /**
   * Logout user
   */
  logout: async () => {
    return await api.post('/auth/logout');
  },
};

export default authService;






