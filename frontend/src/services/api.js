/**
 * API Service for Wealth Coach
 * Handles all backend communication via Axios
 */

import axios from 'axios';

// Use direct backend URL in dev (avoids proxy issues); use /api when proxied or VITE_API_URL set
const API_BASE = import.meta.env.VITE_API_URL || (import.meta.env.DEV ? 'http://127.0.0.1:5000/api' : '/api');

// Generate simple session ID for MVP (persists in memory)
const getSessionId = () => {
  let sid = sessionStorage.getItem('wealth_coach_session');
  if (!sid) {
    sid = 'sess_' + Date.now() + '_' + Math.random().toString(36).slice(2);
    sessionStorage.setItem('wealth_coach_session', sid);
  }
  return sid;
};

const api = axios.create({
  baseURL: API_BASE,
  headers: {
    'Content-Type': 'application/json',
    'X-Session-ID': getSessionId(),
  },
});

export const onboardingApi = {
  submit: (data) => api.post('/onboarding', data),
};

export const mentorApi = {
  chat: (message) => api.post('/mentor/chat', { message }),
};

export const calculatorApi = {
  sip: (data) => api.post('/calculator/sip', data),
};

export const sessionApi = {
  get: () => api.get('/session'),
};

export default api;
