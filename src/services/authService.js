import axios from 'axios';
import { API_ENDPOINTS } from '../api';

class AuthService {
  constructor() {
    this.token = localStorage.getItem('token');
  }

  async login(credentials) {
    try {
      const response = await axios.post(API_ENDPOINTS.AUTH.LOGIN, credentials);
      const { token } = response.data;
      localStorage.setItem('token', token);
      this.token = token;
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  }

  async register(userData) {
    try {
      const response = await axios.post(API_ENDPOINTS.AUTH.REGISTER, userData);
      const { token } = response.data;
      localStorage.setItem('token', token);
      this.token = token;
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  }

  logout() {
    localStorage.removeItem('token');
    this.token = null;
  }

  isAuthenticated() {
    return !!this.token;
  }

  getToken() {
    return this.token;
  }

  getAuthHeaders() {
    return {
      'Authorization': `Bearer ${this.token}`,
      'Content-Type': 'application/json',
    };
  }
}

export default new AuthService();
