/**
 * Footer Component
 * 
 * PROBLEM IT SOLVES: Site footer with links, social media, and company info.
 * Provides additional navigation and builds trust.
 * 
 * REAL-WORLD: Footer is standard because:
 * - Legal requirements (terms, privacy)
 * - Additional navigation
 * - Contact information
 * - Social media links
 */

import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-white text-xl font-bold mb-4">Nykaa</h3>
            <p className="text-sm">
              Your one-stop destination for all beauty and cosmetics products.
              Discover the latest trends and premium quality products.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/products" className="hover:text-primary-400">
                  All Products
                </Link>
              </li>
              <li>
                <Link to="/products?category=Makeup" className="hover:text-primary-400">
                  Makeup
                </Link>
              </li>
              <li>
                <Link to="/products?category=Skincare" className="hover:text-primary-400">
                  Skincare
                </Link>
              </li>
              <li>
                <Link to="/products?category=Haircare" className="hover:text-primary-400">
                  Haircare
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h4 className="text-white font-semibold mb-4">Customer Service</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/contact" className="hover:text-primary-400">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/shipping" className="hover:text-primary-400">
                  Shipping Info
                </Link>
              </li>
              <li>
                <Link to="/returns" className="hover:text-primary-400">
                  Returns
                </Link>
              </li>
              <li>
                <Link to="/faq" className="hover:text-primary-400">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-white font-semibold mb-4">Legal</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/terms" className="hover:text-primary-400">
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="hover:text-primary-400">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} Nykaa. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;






