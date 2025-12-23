import api from './api';

const cartService = {
  /**
   * Get user's cart
   */
  getCart: async () => {
    return await api.get('/cart');
  },

  /**
   * Add item to cart
   */
  addToCart: async (productId, quantity = 1) => {
    return await api.post('/cart/items', { productId, quantity });
  },

  /**
   * Update cart item quantity
   */
  updateCartItem: async (productId, quantity) => {
    return await api.put(`/cart/items/${productId}`, { quantity });
  },

  /**
   * Remove item from cart
   */
  removeFromCart: async (productId) => {
    return await api.delete(`/cart/items/${productId}`);
  },

  /**
   * Clear cart
   */
  clearCart: async () => {
    return await api.delete('/cart');
  },
};

export default cartService;






