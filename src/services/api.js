import axios from 'axios';

/**
 * Axios client pre-configured for future Java / Spring Boot / MySQL backend integration.
 * Set VITE_API_BASE_URL in .env when connecting to the live Spring Boot server.
 */
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api/v1',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use(
  (config) => {
    const rawAuth = localStorage.getItem('cop_auth_session');
    if (rawAuth) {
      try {
        const parsed = JSON.parse(rawAuth);
        if (parsed?.token) {
          config.headers.Authorization = `Bearer ${parsed.token}`;
        }
      } catch {
        // Ignore malformed localStorage session
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('cop_auth_session');
    }
    return Promise.reject(error);
  }
);

export const cateringApi = {
  auth: {
    login: (credentials) => api.post('/auth/login', credentials),
    register: (payload) => api.post('/auth/register', payload),
  },
  customers: {
    getAll: () => api.get('/customers'),
    create: (data) => api.post('/customers', data),
    update: (id, data) => api.put(`/customers/${id}`, data),
    remove: (id) => api.delete(`/customers/${id}`),
  },
  foods: {
    getAll: () => api.get('/foods'),
    create: (data) => api.post('/foods', data),
    update: (id, data) => api.put(`/foods/${id}`, data),
    remove: (id) => api.delete(`/foods/${id}`),
  },
  orders: {
    getAll: () => api.get('/orders'),
    create: (data) => api.post('/orders', data),
    updateStatus: (id, status) => api.patch(`/orders/${id}/status`, { status }),
    remove: (id) => api.delete(`/orders/${id}`),
  },
};

export default api;
