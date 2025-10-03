import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import { AuthStore, initialAuthState } from '../types/authTypes';

/**
 * Zustand store for authentication state management
 * Uses Immer middleware for immutable state updates
 * 
 * This store manages:
 * - User authentication state
 * - Firebase user object
 * - Loading and error states
 * - Authentication actions
 */
export const useAuthStore = create<AuthStore>()(
  immer((set) => ({
    // Initial state
    ...initialAuthState,

    // Actions
    setUser: (user) =>
      set((state) => {
        state.user = user;
        state.isAuthenticated = user !== null;
      }),

    setFirebaseUser: (firebaseUser) =>
      set((state) => {
        state.firebaseUser = firebaseUser;
      }),

    setLoading: (isLoading) =>
      set((state) => {
        state.isLoading = isLoading;
      }),

    setError: (error) =>
      set((state) => {
        state.error = error;
      }),

    setInitialized: (isInitialized) =>
      set((state) => {
        state.isInitialized = isInitialized;
      }),

    signOut: () =>
      set((state) => {
        state.user = null;
        state.firebaseUser = null;
        state.isAuthenticated = false;
        state.error = null;
      }),

    reset: () =>
      set((state) => {
        state.user = null;
        state.firebaseUser = null;
        state.isLoading = false;
        state.isAuthenticated = false;
        state.error = null;
        state.isInitialized = false;
      }),
  }))
);
