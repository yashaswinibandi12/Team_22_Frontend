import axios from 'axios';
import toast from 'react-hot-toast';

const API_BASE_URL = window.location.hostname === 'localhost' && window.location.port === '5173'
  ? 'http://localhost:8080'
  : window.location.origin;

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request Interceptor to attach JWT
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('pcs_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response Interceptor for global error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const response = error.response;
    
    if (!response) {
      toast.error('Network Error: Could not connect to the backend server.');
      return Promise.reject(error);
    }

    const status = response.status;
    const data = response.data;
    const errorMessage = data?.message || 'An unexpected error occurred';

    if (status === 401) {
      const isAuthUrl = error.config?.url && error.config.url.includes('/api/auth/');
      if (!isAuthUrl) {
        localStorage.removeItem('pcs_token');
        localStorage.removeItem('pcs_user');
        toast.error('Session expired. Please login again.');
        
        // Prevent infinite redirect loops if already on login
        if (!window.location.pathname.includes('/login')) {
          window.location.href = '/login?session_expired=true';
        }
      }
    } else if (status === 403) {
      toast.error(errorMessage || 'Unauthorized Access');
    } else if (status === 500) {
      toast.error(errorMessage || 'Server Error. Please try again.');
    } else {
      toast.error(errorMessage);
    }

    return Promise.reject(error);
  }
);

export default api;
export { API_BASE_URL };
