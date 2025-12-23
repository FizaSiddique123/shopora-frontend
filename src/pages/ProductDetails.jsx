/**
 * Product Details Page
 * 
 * PROBLEM IT SOLVES: Shows complete product information for purchase decision.
 * Critical for conversion - users need details before buying.
 * 
 * REAL-WORLD: Product detail pages are essential because:
 * - Detailed product information builds trust
 * - Reviews help purchase decisions
 * - Image gallery showcases product
 * - Add to cart functionality
 */

import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProductById } from '../redux/slices/productSlice';
import { addToCart } from '../redux/slices/cartSlice';
import { formatPrice, formatPriceWithDiscount } from '../utils/formatPrice';
import Loading from '../components/common/Loading';
import Error from '../components/common/Error';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { product, isLoading, error } = useSelector((state) => state.products);
  const { isAuthenticated } = useSelector((state) => state.auth);
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [adding, setAdding] = useState(false);

  useEffect(() => {
    if (id) {
      dispatch(fetchProductById(id));
    }
  }, [id, dispatch]);

  const handleAddToCart = async () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    setAdding(true);
    try {
      await dispatch(addToCart({ productId: product._id, quantity })).unwrap();
      // Success - can show toast notification
      alert('Product added to cart!');
    } catch (err) {
      alert(err || 'Failed to add to cart');
    } finally {
      setAdding(false);
    }
  };

  if (isLoading) return <Loading size="lg" />;
  if (error) return <Error message={error} />;
  if (!product) return <Error message="Product not found" />;

  const hasDiscount = product.originalPrice && product.originalPrice > product.price;
  const priceDisplay = hasDiscount
    ? formatPriceWithDiscount(product.originalPrice, product.price)
    : { discounted: formatPrice(product.price) };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Image Gallery */}
        <div>
          <div className="aspect-square bg-gray-100 rounded-lg overflow-hidden mb-4">
            <img
              src={product.images?.[selectedImage] || '/placeholder.jpg'}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>
          {product.images?.length > 1 && (
            <div className="flex gap-2">
              {product.images.map((img, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`w-20 h-20 rounded-lg overflow-hidden border-2 ${
                    selectedImage === index ? 'border-primary-500' : 'border-gray-200'
                  }`}
                >
                  <img src={img} alt={`${product.name} ${index + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Info */}
        <div>
          <p className="text-primary-500 text-sm font-medium mb-2">{product.brand}</p>
          <h1 className="text-3xl font-bold mb-4">{product.name}</h1>

          {/* Rating */}
          {product.rating > 0 && (
            <div className="flex items-center mb-4">
              <span className="text-yellow-400 text-xl">★</span>
              <span className="ml-2 text-gray-600">
                {product.rating} ({product.numReviews} reviews)
              </span>
            </div>
          )}

          {/* Price */}
          <div className="mb-6">
            <div className="flex items-center space-x-4 mb-2">
              <span className="text-3xl font-bold text-gray-900">
                {priceDisplay.discounted}
              </span>
              {hasDiscount && (
                <>
                  <span className="text-xl text-gray-500 line-through">
                    {priceDisplay.original}
                  </span>
                  <span className="bg-primary-500 text-white px-2 py-1 rounded text-sm font-semibold">
                    {priceDisplay.discount}
                  </span>
                </>
              )}
            </div>
            <p className="text-green-600 font-medium">
              {product.inStock ? 'In Stock' : 'Out of Stock'}
            </p>
          </div>

          {/* Quantity Selector */}
          <div className="mb-6">
            <label className="block text-sm font-medium mb-2">Quantity</label>
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-10 h-10 border border-gray-300 rounded-lg hover:bg-gray-50"
              >
                -
              </button>
              <span className="text-lg font-semibold w-12 text-center">{quantity}</span>
              <button
                onClick={() => setQuantity(Math.min(product.stock || 10, quantity + 1))}
                className="w-10 h-10 border border-gray-300 rounded-lg hover:bg-gray-50"
              >
                +
              </button>
            </div>
          </div>

          {/* Add to Cart Button */}
          <button
            onClick={handleAddToCart}
            disabled={adding || !product.inStock}
            className={`w-full py-3 rounded-lg font-semibold text-lg transition-colors mb-4 ${
              !product.inStock
                ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                : adding
                ? 'bg-primary-400 text-white cursor-wait'
                : 'bg-primary-500 text-white hover:bg-primary-600'
            }`}
          >
            {adding ? 'Adding...' : !product.inStock ? 'Out of Stock' : 'Add to Cart'}
          </button>

          {/* Description */}
          <div className="border-t pt-6 mt-6">
            <h2 className="text-xl font-bold mb-4">Description</h2>
            <p className="text-gray-600 whitespace-pre-line">{product.description}</p>
          </div>

          {/* Reviews Section */}
          {product.reviews && product.reviews.length > 0 && (
            <div className="border-t pt-6 mt-6">
              <h2 className="text-xl font-bold mb-4">Customer Reviews</h2>
              <div className="space-y-4">
                {product.reviews.slice(0, 5).map((review, index) => (
                  <div key={index} className="border-b pb-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-semibold">{review.name}</span>
                      <div className="flex items-center">
                        {[...Array(5)].map((_, i) => (
                          <span
                            key={i}
                            className={i < review.rating ? 'text-yellow-400' : 'text-gray-300'}
                          >
                            ★
                          </span>
                        ))}
                      </div>
                    </div>
                    <p className="text-gray-600">{review.comment}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
