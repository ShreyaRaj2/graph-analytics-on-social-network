// Location: frontend/src/services/authService.js
// Authentication Service

import axios from 'axios';
import { API_ENDPOINTS } from '../config/api.js';

class AuthService {
  async signup(userData) {
    try {
      const response = await axios.post(API_ENDPOINTS.AUTH_SIGNUP, userData);
      if (response.data.token) {
        localStorage.setItem('token', response.data.token);
        localStorage.setItem('user', JSON.stringify(response.data.user));
      }
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  }

  async login(email, password) {
    try {
      const response = await axios.post(API_ENDPOINTS.AUTH_LOGIN, { email, password });
      if (response.data.token) {
        localStorage.setItem('token', response.data.token);
        localStorage.setItem('user', JSON.stringify(response.data.user));
      }
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  }

  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  }

  getToken() {
    return localStorage.getItem('token');
  }

  getUser() {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  }

  isAuthenticated() {
    return !!this.getToken();
  }

  async getProfile() {
    try {
      const token = this.getToken();
      const response = await axios.get(API_ENDPOINTS.AUTH_PROFILE, {
        headers: { Authorization: `Bearer ${token}` }
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  }
}

export default new AuthService();
