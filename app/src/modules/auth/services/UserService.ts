import { doc, setDoc, getDoc, serverTimestamp } from 'firebase/firestore';
import { getFirebaseFirestore } from './firebaseApp';
import { User, DEFAULT_USER_PREFERENCES, INITIAL_USER_STATS } from '../../../types/models';

/**
 * UserService handles Firestore user profile operations
 */
class UserService {
   /**
    * Create a new user profile in Firestore
    */
   async createUserProfile(userId: string, email: string, name: string): Promise<User> {
      const db = getFirebaseFirestore();
      const userRef = doc(db, 'users', userId);

      const userData = {
         id: userId,
         email,
         name,
         preferences: DEFAULT_USER_PREFERENCES,
         stats: INITIAL_USER_STATS,
         createdAt: serverTimestamp(),
         updatedAt: serverTimestamp(),
      };

      await setDoc(userRef, userData);

      // Return the user object with Date objects instead of server timestamps
      return {
         ...userData,
         createdAt: new Date(),
         updatedAt: new Date(),
      };
   }

   /**
    * Get user profile from Firestore
    */
   async getUserProfile(userId: string): Promise<User | null> {
      const db = getFirebaseFirestore();
      const userRef = doc(db, 'users', userId);
      const userSnap = await getDoc(userRef);

      if (!userSnap.exists()) {
         return null;
      }

      const data = userSnap.data();
      return {
         id: data.id,
         email: data.email,
         name: data.name,
         familyId: data.familyId,
         partnerId: data.partnerId,
         preferences: data.preferences,
         stats: {
            ...data.stats,
            lastWorkoutDate: data.stats.lastWorkoutDate?.toDate() || null,
         },
         createdAt: data.createdAt?.toDate() || new Date(),
         updatedAt: data.updatedAt?.toDate() || new Date(),
      };
   }

   /**
    * Update user profile in Firestore
    */
   async updateUserProfile(userId: string, updates: Partial<User>): Promise<void> {
      const db = getFirebaseFirestore();
      const userRef = doc(db, 'users', userId);

      await setDoc(
         userRef,
         {
            ...updates,
            updatedAt: serverTimestamp(),
         },
         { merge: true }
      );
   }
}

// Export a singleton instance
export const userService = new UserService();

