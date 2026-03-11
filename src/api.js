const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8080/api';

export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: `${API_BASE_URL}/auth/login`,
    REGISTER: `${API_BASE_URL}/auth/register`,
  },
  PRODUCTS: {
    GET_ALL: `${API_BASE_URL}/products`,
    GET_BY_ID: (id) => `${API_BASE_URL}/products/${id}`,
    SEARCH: `${API_BASE_URL}/products/search`,
    GET_BY_CATEGORY: (categoryId) => `${API_BASE_URL}/products/category/${categoryId}`,
  },
  CATEGORIES: {
    GET_ALL: `${API_BASE_URL}/categories`,
    GET_BY_ID: (id) => `${API_BASE_URL}/categories/${id}`,
  },
  CART: {
    GET: `${API_BASE_URL}/cart`,
    ADD: `${API_BASE_URL}/cart/add`,
    UPDATE: `${API_BASE_URL}/cart/update`,
    REMOVE: `${API_BASE_URL}/cart/remove`,
    CLEAR: `${API_BASE_URL}/cart/clear`,
  },
  ORDERS: {
    GET_ALL: `${API_BASE_URL}/orders/my-orders`,
    GET_BY_ID: (id) => `${API_BASE_URL}/orders/${id}`,
    PLACE: `${API_BASE_URL}/orders`,
  },
  PAYMENTS: {
    PROCESS: (orderId) => `${API_BASE_URL}/payments/process/${orderId}`,
    GET_BY_ORDER: (orderId) => `${API_BASE_URL}/payments/order/${orderId}`,
  },
};
