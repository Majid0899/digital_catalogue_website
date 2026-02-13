import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      console.error('API Error:', error.response.data.message || error.message);
    } else if (error.request) {
      console.error('Network Error:', error.message);
    } else {
      console.error('Error:', error.message);
    }
    return Promise.reject(error);
  }
);

// Products API
export const productAPI = {
  getAll: (params) => api.get('/products', { params }),
  getBySlug: (slug) => api.get(`/products/${slug}`),
  getFeatured: (limit = 6) => api.get(`/products/featured?limit=${limit}`),
  getRelated: (slug, limit = 4) => api.get(`/products/${slug}/related?limit=${limit}`),
  search: (query) => api.get(`/products/search?q=${query}`),
};

// Categories API
export const categoryAPI = {
  getAll: () => api.get('/categories'),
  getBySlug: (slug) => api.get(`/categories/${slug}`),
};

// Inquiries API
export const inquiryAPI = {
  create: (data) => api.post('/inquiries', data),
};

// Contact API
export const contactAPI = {
  create: (data) => api.post('/contact', data),
};

export default api;