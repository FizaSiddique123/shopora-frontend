/**
 * Redux Store Configuration
 * 
 * PROBLEM IT SOLVES: Centralized state management for the entire application.
 * Instead of prop drilling or local state everywhere, Redux provides a
 * single source of truth.
 * 
 * HOW IT WORKS: Redux Toolkit simplifies Redux setup with:
 * - configureStore() - Sets up store with good defaults
 * - Slices - Organized state and reducers
 * - DevTools - Redux DevTools integration for debugging
 * 
 * REAL-WORLD: Companies use Redux for:
 * - Global state (auth, cart, user preferences)
 * - Complex state logic
 * - Time-travel debugging
 * - Predictable state updates
 * 
 * WHY REDUX TOOLKIT: 
 * - Less boilerplate than vanilla Redux
 * - Built-in Immer (allows mutating state in reducers)
 * - Better TypeScript support
 * - Recommended by Redux team
 */

import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import productReducer from './slices/productSlice';
import cartReducer from './slices/cartSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    products: productReducer,
    cart: cartReducer,
  },
  // Redux DevTools automatically enabled in development
  devTools: process.env.NODE_ENV !== 'production',
});








