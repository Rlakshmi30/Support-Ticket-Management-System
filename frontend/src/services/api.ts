
import axios from 'axios';

const api = axios.create({
baseURL: import.meta.env.VITE_API_URL || 'https://support-ticket-management-system-s1h1.onrender.com/api/v1',  headers: {
    'Content-Type': 'application/json'
  }
});

api.interceptors.request.use((config) => {
  const token = sessionStorage.getItem('token');

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export default api;
