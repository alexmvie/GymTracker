import { User as FirebaseUser } from 'firebase/auth';
import { User } from '../../../types/models';

/**
 * Authentication state managed by authStore
 */
export interface AuthState {
  // Current authenticated user (app-specific user data)
  user: User | null;
  
  // Firebase authentication user
  firebaseUser: FirebaseUser | null;
  
  // Loading and error states
  isLoading: boolean;
  isAuthenticated: boolean;
  error: string | null;
  
  // Initialization flag
  isInitialized: boolean;
}

/**
 * Authentication actions available in the store
 */
export interface AuthActions {
  // Set the current user
  setUser: (user: User | null) => void;
  
  // Set the Firebase user
  setFirebaseUser: (firebaseUser: FirebaseUser | null) => void;
  
  // Set loading state
  setLoading: (isLoading: boolean) => void;
  
  // Set error state
  setError: (error: string | null) => void;
  
  // Mark auth as initialized
  setInitialized: (isInitialized: boolean) => void;
  
  // Sign out
  signOut: () => void;
  
  // Reset the entire auth state
  reset: () => void;
}

/**
 * Complete auth store type combining state and actions
 */
export type AuthStore = AuthState & AuthActions;

/**
 * Initial authentication state
 */
export const initialAuthState: AuthState = {
  user: null,
  firebaseUser: null,
  isLoading: true,
  isAuthenticated: false,
  error: null,
  isInitialized: false,
};
