import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword,
  signOut as firebaseSignOut,
  onAuthStateChanged,
  User as FirebaseUser,
  Unsubscribe
} from 'firebase/auth';
import { getFirebaseAuth } from './firebaseApp';
import { useAuthStore } from '../store/authStore';

/**
 * AuthService handles Firebase authentication operations
 * and syncs auth state with the Zustand store
 */
class AuthService {
  private unsubscribe: Unsubscribe | null = null;
  private isInitialized = false;

  /**
   * Initialize auth state listener
   * This will automatically update the store when Firebase auth state changes
   */
  initialize(): void {
    // Prevent multiple initializations
    if (this.isInitialized) {
      return;
    }
    this.isInitialized = true;

    const auth = getFirebaseAuth();

    // Set up auth state observer
    this.unsubscribe = onAuthStateChanged(
      auth,
      (firebaseUser: FirebaseUser | null) => {
        // Use setTimeout to defer state updates and avoid render loops
        setTimeout(() => {
          if (firebaseUser) {
            // User is signed in - create a minimal user object
            const user = {
              id: firebaseUser.uid,
              email: firebaseUser.email || '',
              name: firebaseUser.displayName || 'User',
              preferences: {
                units: 'metric' as const,
                defaultRestTime: 10,
                defaultWorkTime: 20,
                notifications: true,
              },
              stats: {
                totalWorkouts: 0,
                currentStreak: 0,
                lastWorkoutDate: null,
              },
              createdAt: new Date(),
              updatedAt: new Date(),
            };
            
            // Batch all state updates together
            useAuthStore.setState({
              firebaseUser,
              user,
              isAuthenticated: true,
              error: null,
              isLoading: false,
              isInitialized: true,
            });
          } else {
            // User is signed out - batch updates
            useAuthStore.setState({
              firebaseUser: null,
              user: null,
              isAuthenticated: false,
              error: null,
              isLoading: false,
              isInitialized: true,
            });
          }
        }, 0);
      },
      (error) => {
        console.error('Auth observer error:', error);
        setTimeout(() => {
          useAuthStore.setState({
            error: error.message,
            isLoading: false,
            isInitialized: true,
          });
        }, 0);
      }
    );
  }

  /**
   * Sign in with email and password
   */
  async signIn(email: string, password: string): Promise<void> {
    const auth = getFirebaseAuth();
    
    try {
      useAuthStore.setState({ isLoading: true, error: null });
      
      await signInWithEmailAndPassword(auth, email, password);
      // Auth state change will be handled by the listener
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Sign in failed';
      useAuthStore.setState({ error: errorMessage, isLoading: false });
      throw error;
    }
  }

  /**
   * Sign up with email and password
   */
  async signUp(email: string, password: string, name: string): Promise<void> {
    const auth = getFirebaseAuth();
    
    try {
      useAuthStore.setState({ isLoading: true, error: null });
      
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      
      // TODO: Create user profile in Firestore
      console.log('User created:', userCredential.user.uid);
      
      // Auth state change will be handled by the listener
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Sign up failed';
      useAuthStore.setState({ error: errorMessage, isLoading: false });
      throw error;
    }
  }

  /**
   * Sign out the current user
   */
  async signOut(): Promise<void> {
    const auth = getFirebaseAuth();
    
    try {
      useAuthStore.setState({ isLoading: true });
      await firebaseSignOut(auth);
      // Auth state change will be handled by the listener
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Sign out failed';
      useAuthStore.setState({ error: errorMessage, isLoading: false });
      throw error;
    }
  }

  /**
   * Clean up auth listener
   */
  cleanup(): void {
    if (this.unsubscribe) {
      this.unsubscribe();
      this.unsubscribe = null;
      this.isInitialized = false;
    }
  }
}

// Export a singleton instance
export const authService = new AuthService();
