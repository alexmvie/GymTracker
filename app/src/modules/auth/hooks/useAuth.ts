import { useAuthStore } from '../store/authStore';
import { User } from '../../../types/models';
import { User as FirebaseUser } from 'firebase/auth';

/**
 * Hook to access the current authenticated user
 * Returns null if no user is authenticated
 */
export const useUser = (): User | null => {
  return useAuthStore((state) => state.user);
};

/**
 * Hook to access the Firebase user object
 */
export const useFirebaseUser = (): FirebaseUser | null => {
  return useAuthStore((state) => state.firebaseUser);
};

/**
 * Hook to check if user is authenticated
 */
export const useIsAuthenticated = (): boolean => {
  return useAuthStore((state) => state.isAuthenticated);
};

/**
 * Hook to access authentication loading state
 */
export const useAuthLoading = (): boolean => {
  return useAuthStore((state) => state.isLoading);
};

/**
 * Hook to access authentication error
 */
export const useAuthError = (): string | null => {
  return useAuthStore((state) => state.error);
};

/**
 * Hook to check if auth has been initialized
 */
export const useAuthInitialized = (): boolean => {
  return useAuthStore((state) => state.isInitialized);
};

/**
 * Hook to access all authentication actions
 * Use this when you need to perform auth operations
 */
export const useAuthActions = () => {
  return useAuthStore((state) => ({
    setUser: state.setUser,
    setFirebaseUser: state.setFirebaseUser,
    setLoading: state.setLoading,
    setError: state.setError,
    setInitialized: state.setInitialized,
    signOut: state.signOut,
    reset: state.reset,
  }));
};

/**
 * Convenience hook that returns commonly used auth state
 * Use this when you need multiple auth properties
 */
export const useAuth = () => {
  return useAuthStore((state) => ({
    user: state.user,
    firebaseUser: state.firebaseUser,
    isAuthenticated: state.isAuthenticated,
    isLoading: state.isLoading,
    error: state.error,
    isInitialized: state.isInitialized,
  }));
};
