// frontend/src/lib/api-client.js
import axios from 'axios';

// Create an Axios instance
const apiClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000',
  timeout: 10000, // 10 seconds timeout
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add JWT token to requests
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem(process.env.NEXT_PUBLIC_JWT_STORAGE_KEY);
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle common errors
apiClient.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    // Handle specific error cases
    if (error.response?.status === 401) {
      // Token might be expired, redirect to login
      localStorage.removeItem(process.env.NEXT_PUBLIC_JWT_STORAGE_KEY);
      window.location.href = '/signin';
    }
    
    return Promise.reject(error);
  }
);

export default apiClient;

// Export specific API functions
export const authAPI = {
  register: (userData) => apiClient.post('/api/auth/register', userData),
  login: (credentials) => apiClient.post('/api/auth/login', credentials),
};

export const tasksAPI = {
  getAll: () => apiClient.get('/api/tasks'),
  getById: (taskId) => apiClient.get(`/api/tasks/${taskId}`),
  create: (taskData) => apiClient.post('/api/tasks', taskData),
  update: (taskId, taskData) => apiClient.put(`/api/tasks/${taskId}`, taskData),
  delete: (taskId) => apiClient.delete(`/api/tasks/${taskId}`),
  toggleCompletion: (taskId) => apiClient.patch(`/api/tasks/${taskId}/complete`),
};