import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api';

const api = axios.create({
  baseURL: API_BASE_URL,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, (error) => {
  return Promise.reject(error);
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '#/login';
    }
    return Promise.reject(error);
  }
);

export const authService = {
  login: (credentials) => api.post('/auth/login', credentials),
  register: (data) => api.post('/auth/register', data),
};

export const farmService = {
  getFarms: (farmerId) => api.get(`/farms?farmerId=${farmerId}`),
  createFarm: (farmerId, farmData) => api.post(`/farms?farmerId=${farmerId}`, farmData),
  updateFarm: (id, farmData) => api.put(`/farms/${id}`, farmData),
  deleteFarm: (id) => api.delete(`/farms/${id}`),
};

export const cropService = {
  getCrops: (search) => api.get('/crops' + (search ? `?search=${encodeURIComponent(search)}` : '')),
  recommendCrops: (farmerId, data) => api.post(`/crops/recommend?farmerId=${farmerId}`, data),
};

export const diseaseService = {
  predictDisease: (farmerId, cropHint, formData) => 
    api.post(`/disease/predict?farmerId=${farmerId}&cropHint=${encodeURIComponent(cropHint || '')}`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    }),
  getDiseases: (search) => api.get('/diseases' + (search ? `?search=${encodeURIComponent(search)}` : '')),
  getPredictions: (farmerId) => api.get('/diseases/predictions' + (farmerId ? `?farmerId=${farmerId}` : '')),
};

export const advisoryService = {
  getWeather: (location, state) => api.get(`/weather?location=${encodeURIComponent(location || 'Anand')}&state=${encodeURIComponent(state || 'Gujarat')}`),
  getMarketPrices: (crop, state, search) => {
    let url = '/market-prices?';
    if (crop) url += `crop=${encodeURIComponent(crop)}&`;
    if (state) url += `state=${encodeURIComponent(state)}&`;
    if (search) url += `search=${encodeURIComponent(search)}&`;
    return api.get(url);
  },
  predictYield: (farmerId, data) => api.post(`/yield/predict?farmerId=${farmerId}`, data),
  getFertilizerGuidance: (farmerId, data) => api.post(`/fertilizer/guidance?farmerId=${farmerId}`, data),
  getSchemes: (search) => api.get('/schemes' + (search ? `?search=${encodeURIComponent(search)}` : '')),
  getArticles: (search) => api.get('/articles' + (search ? `?search=${encodeURIComponent(search)}` : '')),
};

export const expertService = {
  getQueries: (farmerId, expertId) => {
    let url = '/expert/queries?';
    if (farmerId) url += `farmerId=${farmerId}&`;
    if (expertId) url += `expertId=${expertId}&`;
    return api.get(url);
  },
  submitQuery: (farmerId, data) => api.post(`/expert/queries?farmerId=${farmerId}`, data),
  respondQuery: (queryId, expertId, data) => api.post(`/expert/queries/${queryId}/respond?expertId=${expertId}`, data),
  getQueryResponses: (queryId) => api.get(`/expert/queries/${queryId}/responses`),
  getDashboardStats: (expertId) => api.get(`/expert/dashboard` + (expertId ? `?expertId=${expertId}` : '')),
};

export const adminService = {
  getDashboardStats: () => api.get('/admin/dashboard'),
  getUsers: () => api.get('/admin/users'),
  getFarmers: () => api.get('/admin/farmers'),
  getExperts: () => api.get('/admin/experts'),
  getReports: (type) => api.get('/admin/reports' + (type ? `?type=${type}` : '')),
  toggleUserStatus: (id) => api.put(`/admin/users/${id}/toggle-status`),
  createScheme: (data) => api.post('/admin/schemes', data),
  updateScheme: (id, data) => api.put(`/admin/schemes/${id}`, data),
  deleteScheme: (id) => api.delete(`/admin/schemes/${id}`),
  createMarketPrice: (data) => api.post('/admin/market-prices', data),
  deleteMarketPrice: (id) => api.delete(`/admin/market-prices/${id}`),
  getAuditLogs: () => api.get('/admin/audit-logs'),
};

export const notificationService = {
  getNotifications: (userId) => api.get(`/notifications?userId=${userId}`),
  markAsRead: (id) => api.put(`/notifications/${id}/read`),
};

export default api;
