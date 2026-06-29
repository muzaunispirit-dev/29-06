import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  timeout: 30000,
});

// Attach token to every request
api.interceptors.request.use((config) => {
  // If request already has an Authorization header, don't overwrite it
  if (config.headers.Authorization) return config;

  // Try admin token first, then player token
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  } else {
    const pToken = localStorage.getItem('playerToken') || sessionStorage.getItem('playerToken');
    if (pToken) config.headers.Authorization = `Bearer ${pToken}`;
  }
  return config;
});

// Handle 401 globally
api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      // Clear whatever tokens we have
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      localStorage.removeItem('playerToken');
      localStorage.removeItem('playerUser');
      sessionStorage.removeItem('playerToken');
      sessionStorage.removeItem('playerUser');
      
      // Only redirect if not already on login
      if (window.location.pathname !== '/login') {
        window.location.href = '/login';
      }
    }
    return Promise.reject(err);
  }
);

export default api;
