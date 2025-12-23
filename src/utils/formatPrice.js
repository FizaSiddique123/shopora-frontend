/**
 * Price Formatting Utility
 * 
 * PROBLEM IT SOLVES: Consistent price formatting across the app.
 * Indian Rupee formatting with proper currency symbols.
 * 
 * REAL-WORLD: Price formatting is always a utility because:
 * - Used in many components (product cards, cart, checkout)
 * - Consistency is important for UX
 * - Easy to change format globally
 */

/**
 * Format price in Indian Rupee format
 * @param {Number} price - Price in rupees
 * @returns {String} Formatted price string (e.g., "₹999.00")
 */
export const formatPrice = (price) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price);
};

/**
 * Format price with discount
 * @param {Number} originalPrice - Original price
 * @param {Number} discountedPrice - Discounted price
 * @returns {Object} { original, discounted, discount }
 */
export const formatPriceWithDiscount = (originalPrice, discountedPrice) => {
  const discount = Math.round(((originalPrice - discountedPrice) / originalPrice) * 100);
  
  return {
    original: formatPrice(originalPrice),
    discounted: formatPrice(discountedPrice),
    discount: `${discount}% OFF`,
  };
};






