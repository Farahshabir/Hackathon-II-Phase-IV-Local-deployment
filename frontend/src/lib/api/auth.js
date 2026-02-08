// frontend/src/lib/api/auth.js
import apiClient from '../api-client';

export const authAPI = {
  /**
   * Register a new user
   * @param {Object} userData - User registration data
   * @returns {Promise} - API response promise
   */
  register: async (userData) => {
    try {
      const response = await apiClient.post('/api/auth/register', userData);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  /**
   * Login user and get JWT token
   * @param {Object} credentials - User credentials (email, password)
   * @returns {Promise} - API response promise
   */
  login: async (credentials) => {
    try {
      const response = await apiClient.post('/api/auth/login', credentials);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  /**
   * Logout user (client-side only, no API call needed)
   * @returns {Promise} - Promise that resolves when logout is complete
   */
  logout: async () => {
    // Remove token from local storage
    localStorage.removeItem(process.env.NEXT_PUBLIC_JWT_STORAGE_KEY);
    // Return a resolved promise since this is client-side only
    return Promise.resolve({ success: true });
  },

  /**
   * Refresh user token
   * @param {string} refreshToken - Refresh token
   * @returns {Promise} - API response promise
   */
  refreshToken: async (refreshToken) => {
    try {
      const response = await apiClient.post('/api/auth/refresh', {
        refresh_token: refreshToken
      });
      return response.data;
    } catch (error) {
      throw error;
    }
  }
};