/**
 * Main App Component
 * 
 * PROBLEM IT SOLVES: Root component that sets up routing and layout.
 * All pages are rendered through this component.
 * 
 * HOW IT WORKS:
 * - React Router handles navigation
 * - Layout components (Navbar, Footer) wrap all pages
 * - Redux Provider wraps entire app (in main.jsx)
 * 
 * REAL-WORLD: App.jsx is the entry point because:
 * - Central routing configuration
 * - Global layout (navbar, footer on all pages)
 * - Error boundaries (can add later)
 * - Global providers
 */

import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/layout/Layout";

import Home from "./pages/Home";
import Products from "./pages/Products";
import ProductDetails from "./pages/ProductDetails";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Cart from "./pages/Cart";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/products/:id" element={<ProductDetails />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/cart" element={<Cart />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;





