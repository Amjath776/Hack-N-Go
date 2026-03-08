/**
 * API Client
 * Centralized Axios instance for communicating with the backend.
 */

import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_URL || '/api';

const api = axios.create({
  baseURL: API_BASE,
  timeout: 30000,
  headers: { 'Content-Type': 'application/json' },
});

// ── Documents ───────────────────────────────────────────────────────────────

export const getDocuments = (page = 1, limit = 50) =>
  api.get(`/documents?page=${page}&limit=${limit}`).then(r => r.data);

export const getDocumentStats = () =>
  api.get('/documents/stats').then(r => r.data);

export const createDocument = (doc) =>
  api.post('/documents', doc).then(r => r.data);

export const deleteDocument = (id) =>
  api.delete(`/documents/${id}`).then(r => r.data);

// ── Search ──────────────────────────────────────────────────────────────────

export const semanticSearch = (query, limit = 10) =>
  api.post('/search', { query, limit }).then(r => r.data);

export const findSimilar = (id, limit = 5) =>
  api.post(`/search/similar/${id}`, { limit }).then(r => r.data);

// ── Health ──────────────────────────────────────────────────────────────────

export const checkHealth = () =>
  api.get('/health').then(r => r.data);

export default api;
