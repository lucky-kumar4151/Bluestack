import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Lazy store getter to avoid circular dependency
let getStore = null;
let getLogoutAction = null;

// Temporary interceptors for initial setup (using localStorage as fallback)
let requestInterceptorId = api.interceptors.request.use(
  (config) => {
    // Try to get token from localStorage as fallback
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

let responseInterceptorId = api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Function to setup interceptors after store is created
export const setupInterceptors = (store, logoutAction) => {
  getStore = () => store;
  getLogoutAction = () => logoutAction;

  // Remove temporary interceptors
  api.interceptors.request.eject(requestInterceptorId);
  api.interceptors.response.eject(responseInterceptorId);

  // Add proper interceptors with store access
  api.interceptors.request.use(
    (config) => {
      const storeInstance = getStore();
      if (storeInstance) {
        const state = storeInstance.getState();
        const token = state.auth?.token;
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
      } else {
        // Fallback to localStorage
        const token = localStorage.getItem('token');
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
      }
      return config;
    },
    (error) => {
      return Promise.reject(error);
    }
  );

  api.interceptors.response.use(
    (response) => response,
    (error) => {
      if (error.response?.status === 401) {
        // Handle unauthorized - clear token and redirect to login
        const storeInstance = getStore();
        const logout = getLogoutAction();
        if (storeInstance && logout) {
          storeInstance.dispatch(logout());
        } else {
          localStorage.removeItem('token');
        }
        window.location.href = '/login';
      }
      return Promise.reject(error);
    }
  );
};

export default api;

