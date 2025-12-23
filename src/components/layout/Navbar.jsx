/**
 * Navbar Component
 * 
 * PROBLEM IT SOLVES: Main navigation component for the entire app.
 * Shows logo, search, user menu, cart icon with count.
 * 
 * HOW IT WORKS: 
 * - Uses Redux to get auth state and cart count
 * - Conditionally renders login/register vs user menu
 * - Shows cart badge with item count
 * - Responsive design with mobile menu
 * 
 * REAL-WORLD: Navbar is always at the top because:
 * - Consistent navigation across pages
 * - User expects cart/search in navbar
 * - Brand identity (logo always visible)
 */

import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { useAuth } from "../../hooks/useAuth";

const Navbar = () => {
  const { isAuthenticated, user, logout } = useAuth();

  const cartItems = useSelector(
    (state) => state.cart?.totalItems || 0
  );

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-pink-600 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-xl">S</span>
            </div>
            <span className="text-2xl font-bold text-pink-600">
              Shopora
            </span>
          </Link>

          {/* Right Section */}
          <div className="flex items-center space-x-6">

            <Link
              to="/products"
              className="text-gray-700 hover:text-pink-500"
            >
              Products
            </Link>

            {/* Cart */}
            <Link
              to="/cart"
              className="relative text-gray-700 hover:text-pink-500"
            >
              Cart
              {cartItems > 0 && (
                <span className="absolute -top-2 -right-3 bg-pink-600 text-white text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full">
                  {cartItems}
                </span>
              )}
            </Link>

            {/* Auth Section */}
            {isAuthenticated ? (
              <div className="flex items-center space-x-4">
                <span className="text-gray-700 font-medium">
                  Hi, {user?.name || "User"}
                </span>

                <button
                  onClick={logout}
                  className="text-sm text-red-500 hover:underline"
                >
                  Logout
                </button>
              </div>
            ) : (
              <Link
                to="/login"
                className="text-gray-700 hover:text-pink-500"
              >
                Login
              </Link>
            )}
          </div>

        </div>
      </div>
    </nav>
  );
};

export default Navbar;





