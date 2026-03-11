import axios from 'axios';
import { API_ENDPOINTS } from '../api';
import authService from './authService';

class ProductService {
  async getAllProducts(page = 0, size = 10, sortBy = 'name', sortDir = 'asc') {
    try {
      const response = await axios.get(API_ENDPOINTS.PRODUCTS.GET_ALL, {
        params: { page, size, sortBy, sortDir },
        headers: authService.getAuthHeaders(),
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  }

  async getProductById(id) {
    try {
      const response = await axios.get(API_ENDPOINTS.PRODUCTS.GET_BY_ID(id), {
        headers: authService.getAuthHeaders(),
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  }

  async searchProducts(keyword, page = 0, size = 10) {
    try {
      const response = await axios.get(API_ENDPOINTS.PRODUCTS.SEARCH, {
        params: { keyword, page, size },
        headers: authService.getAuthHeaders(),
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  }

  async getProductsByCategory(categoryId, page = 0, size = 10) {
    try {
      const response = await axios.get(API_ENDPOINTS.PRODUCTS.GET_BY_CATEGORY(categoryId), {
        params: { page, size },
        headers: authService.getAuthHeaders(),
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  }
}

export default new ProductService();
