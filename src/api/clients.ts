// src/api/clients.ts
import axios from 'axios';

// Get the business ID from localStorage or your auth context
const getBusinessId = () => {
  // This could come from localStorage, sessionStorage, or your auth context
  return localStorage.getItem('active_business_id') || sessionStorage.getItem('active_business_id');
};

// Create axios instance
const api = axios.create({
  baseURL: 'http://127.0.0.1:8000/api/v1',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add request interceptor to include auth token and business ID
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('access_token');
    const businessId = getBusinessId();
    
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    
    if (businessId) {
      config.headers['X-Business-ID'] = businessId;
    }
    
    console.log('INTERCEPTOR RUNNING:', {
      url: config.url,
      tokenPresent: !!token,
      businessId: businessId
    });
    
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default api;