/**
 * Home Page
 * 
 * PROBLEM IT SOLVES: Landing page that showcases products and drives engagement.
 * First impression is critical for conversion.
 * 
 * REAL-WORLD: Home page strategy:
 * - Hero banner for brand messaging
 * - Categories for easy navigation
 * - Featured/bestseller products to drive sales
 * - Quick access to popular categories
 */

import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/product/ProductCard';
import Loading from '../components/common/Loading';
import productService from '../services/productService';

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [featuredLoading, setFeaturedLoading] = useState(true);

  // Fetch featured products
  useEffect(() => {
    const loadFeatured = async () => {
      try {
        setFeaturedLoading(true);
        const response = await productService.getFeaturedProducts(8);
        setFeaturedProducts(response.data.data.products);
      } catch (err) {
        console.error('Failed to load featured products:', err);
      } finally {
        setFeaturedLoading(false);
      }
    };

    loadFeatured();
  }, []);

  const categories = [
    { name: 'Makeup', icon: '💄', link: '/products?category=Makeup' },
    { name: 'Skincare', icon: '✨', link: '/products?category=Skincare' },
    { name: 'Haircare', icon: '💇', link: '/products?category=Haircare' },
    { name: 'Fragrance', icon: '🌸', link: '/products?category=Fragrance' },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Banner */}
      <section className="bg-gradient-to-r from-primary-400 to-primary-600 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-4">Beauty Made Simple</h1>
          <p className="text-xl mb-8">
            Discover the latest beauty products and cosmetics
          </p>
          <Link
            to="/products"
            className="inline-block bg-white text-primary-600 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors"
          >
            Shop Now
          </Link>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-12 container mx-auto px-4">
        <h2 className="text-3xl font-bold mb-8 text-center">Shop by Category</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {categories.map((category) => (
            <Link
              key={category.name}
              to={category.link}
              className="bg-white rounded-lg shadow-md p-6 text-center hover:shadow-lg transition-shadow"
            >
              <div className="w-16 h-16 bg-primary-100 rounded-full mx-auto mb-4 flex items-center justify-center text-4xl">
                {category.icon}
              </div>
              <h3 className="font-semibold text-lg">{category.name}</h3>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8 text-center">Featured Products</h2>
          {featuredLoading ? (
            <Loading />
          ) : featuredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {featuredProducts.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          ) : (
            <p className="text-center text-gray-600">No featured products available</p>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 container mx-auto px-4">
        <div className="bg-primary-500 text-white rounded-lg p-8 text-center">
          <h2 className="text-3xl font-bold mb-4">New Arrivals Every Week</h2>
          <p className="text-lg mb-6">
            Stay updated with the latest beauty trends and products
          </p>
          <Link
            to="/products"
            className="inline-block bg-white text-primary-600 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors"
          >
            Explore All Products
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
