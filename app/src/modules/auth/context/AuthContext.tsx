import React, { createContext, useContext, useEffect, useState, useRef } from 'react';
import { onAuthStateChanged, User as FirebaseUser } from 'firebase/auth';
import { getFirebaseAuth } from '../services/firebaseApp';
import { User } from '../../../types/models';

interface AuthContextType {
  user: User | null;
  firebaseUser: FirebaseUser | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  isInitialized: boolean;
  error: string | null;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  firebaseUser: null,
  isLoading: true,
  isAuthenticated: false,
  isInitialized: false,
  error: null,
});

export const useAuthContext = () => useContext(AuthContext);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [firebaseUser, setFirebaseUser] = useState<FirebaseUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isInitialized, setIsInitialized] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const unsubscribeRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    // Only set up listener once
    if (unsubscribeRef.current) return;

    const auth = getFirebaseAuth();
    
    unsubscribeRef.current = onAuthStateChanged(
      auth,
      (fbUser) => {
        if (fbUser) {
          // User is signed in
          setFirebaseUser(fbUser);
          
          // Create a minimal user object
          const appUser: User = {
            id: fbUser.uid,
            email: fbUser.email || '',
            name: fbUser.displayName || 'User',
            preferences: {
              units: 'metric',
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
          
          setUser(appUser);
          setError(null);
        } else {
          // User is signed out
          setFirebaseUser(null);
          setUser(null);
        }
        
        setIsLoading(false);
        setIsInitialized(true);
      },
      (err) => {
        console.error('Auth error:', err);
        setError(err.message);
        setIsLoading(false);
        setIsInitialized(true);
      }
    );

    // Cleanup
    return () => {
      if (unsubscribeRef.current) {
        unsubscribeRef.current();
        unsubscribeRef.current = null;
      }
    };
  }, []);

  const value: AuthContextType = {
    user,
    firebaseUser,
    isLoading,
    isAuthenticated: !!user,
    isInitialized,
    error,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
