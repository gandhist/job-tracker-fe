// src/services/api.js
// Layer untuk komunikasi dengan backend API
// Menggunakan Axios dengan interceptor untuk token otomatis

import axios from 'axios';

// Base URL dari environment variable atau default ke localhost
const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

/**
 * Instance Axios dengan konfigurasi default
 */
const api = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' },
});

/**
 * Request Interceptor
 * Otomatis menambahkan JWT token ke setiap request
 */
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

/**
 * Response Interceptor
 * Menangani error 401 (token expired) dengan redirect ke halaman login
 */
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expired atau tidak valid -> paksa logout
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// ============================
// Auth API Services
// ============================
export const authService = {
  /** Registrasi user baru */
  register: (data) => api.post('/auth/register', data),

  /** Login dengan email & password */
  login: (data) => api.post('/auth/login', data),

  /** Ambil data user yang sedang login */
  getMe: () => api.get('/auth/me'),

  /** Update profil user */
  updateProfile: (data) => api.put('/auth/profile', data),

  /** Ubah password */
  changePassword: (data) => api.put('/auth/change-password', data),
};

// ============================
// Job Application API Services
// ============================
export const applicationService = {
  /**
   * Ambil semua lamaran dengan filter dan pagination
   * @param {object} params - { status, search, sortBy, sortOrder, page, limit }
   */
  getAll: (params = {}) => api.get('/applications', { params }),

  /** Ambil statistik dashboard */
  getStats: () => api.get('/applications/stats'),

  /** Ambil detail satu lamaran */
  getById: (id) => api.get(`/applications/${id}`),

  /** Tambah lamaran baru */
  create: (data) => api.post('/applications', data),

  /** Update seluruh data lamaran */
  update: (id, data) => api.put(`/applications/${id}`, data),

  /** Update hanya status lamaran */
  updateStatus: (id, data) => api.patch(`/applications/${id}/status`, data),

  /** Hapus lamaran */
  delete: (id) => api.delete(`/applications/${id}`),
};

export default api;
