import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { useState } from 'react';
import { addToCart } from '../../redux/slices/cartSlice';
import { formatPrice, formatPriceWithDiscount } from '../../utils/formatPrice';

const ProductCard = ({ product }) => {
  const dispatch = useDispatch();
  const { isAuthenticated } = useSelector((state) => state.auth);
  const [adding, setAdding] = useState(false);

  const handleAddToCart = async () => {
    if (!isAuthenticated) {
      window.location.href = '/login';
      return;
    }

    try {
      setAdding(true);
      await dispatch(
        addToCart({ productId: product._id, quantity: 1 })
      ).unwrap();
    } catch (err) {
      console.error('Add to cart failed:', err);
    } finally {
      setAdding(false);
    }
  };

  const hasDiscount =
    product.originalPrice && product.originalPrice > product.price;

  const priceDisplay = hasDiscount
    ? formatPriceWithDiscount(product.originalPrice, product.price)
    : { discounted: formatPrice(product.price) };

  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow overflow-hidden">

      {/* IMAGE → PRODUCT PAGE */}
      <Link to={`/products/${product._id}`}>
        <div className="relative aspect-square bg-gray-100 overflow-hidden">
          <img
            src={product.images?.[0] || '/placeholder.jpg'}
            alt={product.name}
            className="w-full h-full object-cover hover:scale-105 transition-transform"
          />

          {hasDiscount && (
            <span className="absolute top-2 left-2 bg-pink-500 text-white text-xs font-bold px-2 py-1 rounded">
              {priceDisplay.discount}
            </span>
          )}
        </div>
      </Link>

      {/* INFO */}
      <div className="p-4">
        <p className="text-gray-500 text-sm mb-1">{product.brand}</p>

        {/* TITLE → PRODUCT PAGE */}
        <Link to={`/products/${product._id}`}>
          <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2 hover:text-pink-500">
            {product.name}
          </h3>
        </Link>

        {/* PRICE */}
        <div className="flex items-center gap-2 mb-3">
          <span className="text-lg font-bold">
            {priceDisplay.discounted}
          </span>
          {hasDiscount && (
            <span className="text-sm text-gray-400 line-through">
              {priceDisplay.original}
            </span>
          )}
        </div>

        {/* ADD TO CART (NO LINK) */}
        <button
          onClick={handleAddToCart}
          disabled={adding || !product.inStock}
          className={`w-full py-2 rounded-lg font-semibold transition ${!product.inStock
              ? 'bg-gray-300 cursor-not-allowed'
              : adding
                ? 'bg-pink-400'
                : 'bg-pink-500 hover:bg-pink-600 text-white'
            }`}
        >
          {adding ? 'Adding...' : !product.inStock ? 'Out of Stock' : 'Add to Cart'}
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
