/**
 * Custom Hook: useAuth
 * 
 * PROBLEM IT SOLVES: Provides easy access to auth state and actions
 * in any component without importing Redux hooks directly.
 * 
 * HOW IT WORKS: Custom hook that wraps Redux hooks and provides
 * a clean API for components.
 * 
 * REAL-WORLD: Custom hooks are used for:
 * - Encapsulating Redux logic
 * - Making components cleaner
 * - Reusable logic
 */

import { useSelector, useDispatch } from 'react-redux';
import { login, register, logout, getCurrentUser, clearError } from '../redux/slices/authSlice';

export const useAuth = () => {
  const dispatch = useDispatch();
  const { user, isAuthenticated, isLoading, error, token } = useSelector(
    (state) => state.auth
  );

  return {
    // State
    user,
    isAuthenticated,
    isLoading,
    error,
    token,
    
    // Actions
    login: (credentials) => dispatch(login(credentials)),
    register: (userData) => dispatch(register(userData)),
    logout: () => dispatch(logout()),
    getCurrentUser: () => dispatch(getCurrentUser()),
    clearError: () => dispatch(clearError()),
  };
};






