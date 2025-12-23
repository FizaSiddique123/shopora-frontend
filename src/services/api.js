import axios from 'axios';

// Create axios instance with base configuration
const api = axios.create({
  baseURL: '/api', // Proxy to backend (configured in vite.config.js)
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true, // Important: Send cookies (for refresh tokens)
});

api.interceptors.request.use(
  (config) => {
    // Get token from localStorage (set by authSlice after login)
    const token = localStorage.getItem('accessToken');
    
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);


api.interceptors.response.use(
  (response) => {
    // Success response - return as is
    return response;
  },
  (error) => {
    // Handle 401 Unauthorized (token expired or invalid)
    if (error.response?.status === 401) {
      // Clear invalid token
      localStorage.removeItem('accessToken');
      
      
    }
    
    return Promise.reject(error);
  }
);

export default api;






