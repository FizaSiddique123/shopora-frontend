/**
 * Auth Redux Slice
 * 
 * PROBLEM IT SOLVES: Manages authentication state globally.
 * User info, login status, and token are accessible from any component
 * without prop drilling.
 * 
 * HOW IT WORKS: Redux Toolkit slice with:
 * - Initial state (user, token, loading, error)
 * - Actions (login, logout, updateUser)
 * - Reducers (pure functions that update state)
 * 
 * REAL-WORLD: Authentication state is always global because:
 * - Multiple components need to know if user is logged in
 * - Navbar shows user name, cart count, etc.
 * - Protected routes need auth status
 * - Token needed for API calls
 */

import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import authService from '../../services/authService';

// Initial state
const initialState = {
  user: null,
  token: localStorage.getItem('accessToken') || null,
  isAuthenticated: !!localStorage.getItem('accessToken'),
  isLoading: false,
  error: null,
};

/**
 * ASYNC THUNK: Login
 * 
 * WHY ASYNC THUNK: Handles async API calls with loading/error states.
 * Redux Toolkit's recommended way to handle async actions.
 * 
 * FLOW:
 * 1. Call login API
 * 2. Store token in localStorage
 * 3. Return user data
 * 4. Redux automatically handles pending/fulfilled/rejected states
 */
export const login = createAsyncThunk(
  'auth/login',
  async (credentials, { rejectWithValue }) => {
    try {
      const response = await authService.login(credentials);
      // Store token in localStorage for persistence
      localStorage.setItem('accessToken', response.data.data.accessToken);
      return response.data.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.error || 'Login failed'
      );
    }
  }
);

/**
 * ASYNC THUNK: Register
 */
export const register = createAsyncThunk(
  'auth/register',
  async (userData, { rejectWithValue }) => {
    try {
      const response = await authService.register(userData);
      localStorage.setItem('accessToken', response.data.data.accessToken);
      return response.data.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.error || 'Registration failed'
      );
    }
  }
);

/**
 * ASYNC THUNK: Get Current User
 * 
 * WHY: On page refresh, check if user is still logged in.
 * Backend validates token and returns user info.
 */
export const getCurrentUser = createAsyncThunk(
  'auth/getCurrentUser',
  async (_, { rejectWithValue }) => {
    try {
      const response = await authService.getCurrentUser();
      return response.data.data.user;
    } catch (error) {
      // Token invalid, clear it
      localStorage.removeItem('accessToken');
      return rejectWithValue(null);
    }
  }
);

/**
 * ASYNC THUNK: Logout
 */
export const logout = createAsyncThunk(
  'auth/logout',
  async (_, { rejectWithValue }) => {
    try {
      await authService.logout();
      localStorage.removeItem('accessToken');
      return null;
    } catch (error) {
      // Even if API fails, clear local state
      localStorage.removeItem('accessToken');
      return null;
    }
  }
);

// Create slice
const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    // Sync reducer to clear error
    clearError: (state) => {
      state.error = null;
    },
  },
  // Handle async thunk states
  extraReducers: (builder) => {
    // Login
    builder
      .addCase(login.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = action.payload.user;
        state.token = action.payload.accessToken;
        state.isAuthenticated = true;
        state.error = null;
      })
      .addCase(login.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
        state.isAuthenticated = false;
      });

    // Register
    builder
      .addCase(register.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(register.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = action.payload.user;
        state.token = action.payload.accessToken;
        state.isAuthenticated = true;
        state.error = null;
      })
      .addCase(register.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
        state.isAuthenticated = false;
      });

    // Get Current User
    builder
      .addCase(getCurrentUser.fulfilled, (state, action) => {
        state.user = action.payload;
        state.isAuthenticated = true;
      })
      .addCase(getCurrentUser.rejected, (state) => {
        state.user = null;
        state.token = null;
        state.isAuthenticated = false;
      });

    // Logout
    builder
      .addCase(logout.fulfilled, (state) => {
        state.user = null;
        state.token = null;
        state.isAuthenticated = false;
        state.error = null;
      });
  },
});

export const { clearError } = authSlice.actions;
export default authSlice.reducer;






