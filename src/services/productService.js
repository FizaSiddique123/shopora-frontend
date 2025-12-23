/**
 * Product Service
 * 
 * PROBLEM IT SOLVES: Encapsulates all product-related API calls.
 * Handles query parameters for filtering, sorting, pagination.
 */

import api from './api';

const productService = {
  /**
   * Get all products with optional filters
   * @param {Object} filters - { search, category, brand, minPrice, maxPrice, sortBy, page, limit }
   */
  getProducts: async (filters = {}) => {
    const params = new URLSearchParams();
    
    // Add filters to query string
    Object.keys(filters).forEach((key) => {
      if (filters[key]) {
        params.append(key, filters[key]);
      }
    });

    return await api.get(`/products?${params.toString()}`);
  },

  /**
   * Get product by ID
   */
  getProductById: async (id) => {
    return await api.get(`/products/${id}`);
  },

  /**
   * Get all categories
   */
  getCategories: async () => {
    return await api.get('/products/categories');
  },

  /**
   * Get all brands
   */
  getBrands: async () => {
    return await api.get('/products/brands');
  },

  /**
   * Get featured products
   */
  getFeaturedProducts: async (limit = 8) => {
    return await api.get(`/products/featured?limit=${limit}`);
  },

  /**
   * Get bestseller products
   */
  getBestsellerProducts: async (limit = 8) => {
    return await api.get(`/products/bestsellers?limit=${limit}`);
  },
};

export default productService;






