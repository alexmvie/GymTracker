import { create } from 'zustand';
import { AuthStore, initialAuthState } from '../types/authTypes';

/**
 * Zustand store for authentication state management
 * 
 * This store manages:
 * - User authentication state
 * - Firebase user object
 * - Loading and error states
 * - Authentication actions
 */
export const useAuthStore = create<AuthStore>((set, get) => ({
    // Initial state
    ...initialAuthState,

    // Actions
    setUser: (user) =>
      set({ 
        user,
        isAuthenticated: user !== null,
      }, false),

    setFirebaseUser: (firebaseUser) =>
      set({ firebaseUser }, false),

    setLoading: (isLoading) =>
      set({ isLoading }, false),

    setError: (error) =>
      set({ error }, false),

    setInitialized: (isInitialized) =>
      set({ isInitialized }, false),

    signOut: () =>
      set({
        user: null,
        firebaseUser: null,
        isAuthenticated: false,
        error: null,
      }, false),

    reset: () =>
      set(initialAuthState, false),
  })
);
