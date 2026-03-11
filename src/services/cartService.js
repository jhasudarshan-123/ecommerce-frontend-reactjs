import axios from 'axios';
import { API_ENDPOINTS } from '../api';
import authService from './authService';

class CartService {
  async getCart() {
    try {
      const response = await axios.get(API_ENDPOINTS.CART.GET, {
        headers: authService.getAuthHeaders(),
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  }

  async addToCart(productId, quantity) {
    try {
      const response = await axios.post(
        API_ENDPOINTS.CART.ADD,
        null,
        {
          params: { productId, quantity },
          headers: authService.getAuthHeaders(),
        }
      );
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  }

  async updateCartItem(productId, quantity) {
    try {
      const response = await axios.put(
        API_ENDPOINTS.CART.UPDATE,
        null,
        {
          params: { productId, quantity },
          headers: authService.getAuthHeaders(),
        }
      );
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  }

  async removeFromCart(productId) {
    try {
      const response = await axios.delete(
        API_ENDPOINTS.CART.REMOVE,
        {
          params: { productId },
          headers: authService.getAuthHeaders(),
        }
      );
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  }

  async clearCart() {
    try {
      await axios.delete(API_ENDPOINTS.CART.CLEAR, {
        headers: authService.getAuthHeaders(),
      });
    } catch (error) {
      throw error.response?.data || error.message;
    }
  }
}

export default new CartService();
