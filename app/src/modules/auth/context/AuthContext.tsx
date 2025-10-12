import React, { createContext, useContext, useEffect, useState, useRef } from 'react';
import {
   onAuthStateChanged,
   User as FirebaseUser,
   signInWithEmailAndPassword,
   createUserWithEmailAndPassword,
   signOut,
} from 'firebase/auth';
import { getFirebaseAuth } from '../services/firebaseApp';
import { userService } from '../services/UserService';
import { User } from '../../../types/models';

interface AuthContextType {
   user: User | null;
   firebaseUser: FirebaseUser | null;
   isLoading: boolean;
   isAuthenticated: boolean;
   isInitialized: boolean;
   error: string | null;
   signIn: (email: string, password: string) => Promise<void>;
   signUp: (email: string, password: string, name: string) => Promise<void>;
   logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({
   user: null,
   firebaseUser: null,
   isLoading: true,
   isAuthenticated: false,
   isInitialized: false,
   error: null,
   signIn: async () => {},
   signUp: async () => {},
   logout: async () => {},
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
         async (fbUser) => {
            if (fbUser) {
               // User is signed in
               setFirebaseUser(fbUser);

               try {
                  // Try to fetch user profile from Firestore
                  const userProfile = await userService.getUserProfile(fbUser.uid);

                  if (userProfile) {
                     setUser(userProfile);
                  } else {
                     // Create a minimal user object if profile doesn't exist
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
                  }
                  setError(null);
               } catch (err: any) {
                  console.error('Error fetching user profile:', err);
                  setError(err.message);
               }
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

   // Auth methods
   const signIn = async (email: string, password: string) => {
      setIsLoading(true);
      setError(null);
      try {
         const auth = getFirebaseAuth();
         await signInWithEmailAndPassword(auth, email, password);
      } catch (err: any) {
         setError(err.message);
         throw err;
      } finally {
         setIsLoading(false);
      }
   };

   const signUp = async (email: string, password: string, name: string) => {
      setIsLoading(true);
      setError(null);
      try {
         const auth = getFirebaseAuth();
         const userCredential = await createUserWithEmailAndPassword(auth, email, password);

         // Create user profile in Firestore
         await userService.createUserProfile(userCredential.user.uid, email, name);
      } catch (err: any) {
         setError(err.message);
         throw err;
      } finally {
         setIsLoading(false);
      }
   };

   const logout = async () => {
      setIsLoading(true);
      try {
         const auth = getFirebaseAuth();
         await signOut(auth);
      } catch (err: any) {
         setError(err.message);
         throw err;
      } finally {
         setIsLoading(false);
      }
   };

   const value: AuthContextType = {
      user,
      firebaseUser,
      isLoading,
      isAuthenticated: !!user,
      isInitialized,
      error,
      signIn,
      signUp,
      logout,
   };

   return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
