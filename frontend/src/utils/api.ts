import axios from 'axios';

// Create axios instance with default config
const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add auth token to requests if available
API.interceptors.request.use(
  (config) => {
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

// Handle response errors
API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid - clear auth and redirect
      localStorage.removeItem('token');
      localStorage.removeItem('admin');
      if (window.location.pathname.startsWith('/admin')) {
        window.location.href = '/admin/login';
      }
    }
    return Promise.reject(error);
  }
);

// Auth API calls
export const authAPI = {
  login: (email: string, password: string) =>
    API.post('/auth/login', { email, password }),
  verify: () => API.post('/auth/verify'),
};

// Vendors API calls
export const vendorsAPI = {
  getAll: () => API.get('/vendors'),
  getAllAdmin: () => API.get('/vendors/admin'),
  getById: (id: string) => API.get(`/vendors/${id}`),
  create: (data: unknown) => API.post('/vendors', data),
  update: (id: string, data: unknown) => API.put(`/vendors/${id}`, data),
  delete: (id: string) => API.delete(`/vendors/${id}`),
};

// Events API calls
export const eventsAPI = {
  getAll: () => API.get('/events'),
  getFeatured: () => API.get('/events/featured'),
  getAllAdmin: () => API.get('/events/admin/all'),
  getById: (id: string) => API.get(`/events/${id}`),
  create: (formData: FormData) =>
    API.post('/events', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
  update: (id: string, formData: FormData) =>
    API.put(`/events/${id}`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
  deleteImage: (eventId: string, imageId: string) =>
    API.delete(`/events/${eventId}/image/${imageId}`),
  delete: (id: string) => API.delete(`/events/${id}`),
};

// Homepage API calls
export const homepageAPI = {
  getAll: () => API.get('/homepage'),
  getSection: (section: string) => API.get(`/homepage/${section}`),
  updateSection: (section: string, data: unknown) =>
    API.put(`/homepage/${section}`, data),
};

export default API;
