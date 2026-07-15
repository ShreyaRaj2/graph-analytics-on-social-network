// Location: frontend/src/config/api.js
// API Configuration

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

export const API_ENDPOINTS = {
  // Auth
  AUTH_SIGNUP: `${API_BASE_URL}/auth/signup`,
  AUTH_LOGIN: `${API_BASE_URL}/auth/login`,
  AUTH_PROFILE: `${API_BASE_URL}/auth/profile`,

  // Channels
  CHANNELS_ANALYZE: `${API_BASE_URL}/channels/analyze`,
  CHANNELS_LIST: `${API_BASE_URL}/channels`,
  CHANNELS_ANALYTICS: (channelId) => `${API_BASE_URL}/channels/${channelId}/analytics`,

  // System
  HEALTH: `${API_BASE_URL}/health`,
  VERSION: `${API_BASE_URL}/version`
};

export default API_BASE_URL;
