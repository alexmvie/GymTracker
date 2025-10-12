/**
 * ExerciseService - Firestore CRUD operations for exercises
 */

import {
   collection,
   doc,
   getDoc,
   getDocs,
   setDoc,
   updateDoc,
   deleteDoc,
   query,
   where,
   orderBy,
   Timestamp,
   QueryConstraint,
} from 'firebase/firestore';
import { getFirebaseFirestore } from '../../auth/services/firebaseApp';
import { Exercise, MuscleGroup, Difficulty, createExercise } from '../../../types/models';

const COLLECTION_NAME = 'exercises';

/**
 * Get Firestore collection reference
 */
const getExercisesCollection = () => {
   const firestore = getFirebaseFirestore();
   return collection(firestore, COLLECTION_NAME);
};

/**
 * Convert Firestore timestamp to Date
 */
const convertTimestamps = (data: any): Exercise => ({
   ...data,
   createdAt: data.createdAt?.toDate() || new Date(),
   updatedAt: data.updatedAt?.toDate() || new Date(),
});

/**
 * Create a new exercise
 */
export const createExerciseInFirestore = async (
   userId: string,
   name: string,
   muscleGroups: MuscleGroup[],
   options?: Partial<Exercise>
): Promise<Exercise> => {
   const exercisesRef = getExercisesCollection();

   // Generate a new document reference with auto-generated ID
   const newDocRef = doc(exercisesRef);
   const exerciseData = createExercise(userId, name, muscleGroups, options);

   const now = Timestamp.now();
   const dataToSave = {
      ...exerciseData,
      createdAt: now,
      updatedAt: now,
   };

   // Use setDoc instead of addDoc to avoid serverTimestamp issues
   await setDoc(newDocRef, dataToSave);

   return {
      id: newDocRef.id,
      ...exerciseData,
      createdAt: now.toDate(),
      updatedAt: now.toDate(),
   };
};

/**
 * Get exercise by ID
 */
export const getExerciseById = async (exerciseId: string): Promise<Exercise | null> => {
   const firestore = getFirebaseFirestore();
   const docRef = doc(firestore, COLLECTION_NAME, exerciseId);
   const docSnap = await getDoc(docRef);

   if (!docSnap.exists()) {
      return null;
   }

   return convertTimestamps({
      id: docSnap.id,
      ...docSnap.data(),
   });
};

/**
 * Get all exercises for a user
 */
export const getUserExercises = async (userId: string): Promise<Exercise[]> => {
   const exercisesRef = getExercisesCollection();
   const q = query(exercisesRef, where('userId', '==', userId), orderBy('name', 'asc'));

   const querySnapshot = await getDocs(q);
   return querySnapshot.docs.map((doc) =>
      convertTimestamps({
         id: doc.id,
         ...doc.data(),
      })
   );
};

/**
 * Get exercises for a family (shared exercises)
 */
export const getFamilyExercises = async (familyId: string): Promise<Exercise[]> => {
   const exercisesRef = getExercisesCollection();
   const q = query(exercisesRef, where('familyId', '==', familyId), orderBy('name', 'asc'));

   const querySnapshot = await getDocs(q);
   return querySnapshot.docs.map((doc) =>
      convertTimestamps({
         id: doc.id,
         ...doc.data(),
      })
   );
};

/**
 * Get public exercises
 */
export const getPublicExercises = async (): Promise<Exercise[]> => {
   const exercisesRef = getExercisesCollection();
   const q = query(exercisesRef, where('isPublic', '==', true), orderBy('name', 'asc'));

   const querySnapshot = await getDocs(q);
   return querySnapshot.docs.map((doc) =>
      convertTimestamps({
         id: doc.id,
         ...doc.data(),
      })
   );
};

/**
 * Get favorite exercises for a user
 */
export const getFavoriteExercises = async (userId: string): Promise<Exercise[]> => {
   const exercisesRef = getExercisesCollection();
   const q = query(exercisesRef, where('userId', '==', userId), where('isFavorite', '==', true), orderBy('name', 'asc'));

   const querySnapshot = await getDocs(q);
   return querySnapshot.docs.map((doc) =>
      convertTimestamps({
         id: doc.id,
         ...doc.data(),
      })
   );
};

/**
 * Search exercises by muscle group
 */
export const searchExercisesByMuscleGroup = async (userId: string, muscleGroup: MuscleGroup): Promise<Exercise[]> => {
   const exercisesRef = getExercisesCollection();
   const q = query(
      exercisesRef,
      where('userId', '==', userId),
      where('muscleGroups', 'array-contains', muscleGroup),
      orderBy('name', 'asc')
   );

   const querySnapshot = await getDocs(q);
   return querySnapshot.docs.map((doc) =>
      convertTimestamps({
         id: doc.id,
         ...doc.data(),
      })
   );
};

/**
 * Update an exercise
 */
export const updateExercise = async (exerciseId: string, updates: Partial<Exercise>): Promise<void> => {
   const firestore = getFirebaseFirestore();
   const docRef = doc(firestore, COLLECTION_NAME, exerciseId);

   await updateDoc(docRef, {
      ...updates,
      updatedAt: Timestamp.now(),
   });
};

/**
 * Delete an exercise
 */
export const deleteExercise = async (exerciseId: string): Promise<void> => {
   const firestore = getFirebaseFirestore();
   const docRef = doc(firestore, COLLECTION_NAME, exerciseId);
   await deleteDoc(docRef);
};

/**
 * Toggle favorite status
 */
export const toggleFavorite = async (exerciseId: string, isFavorite: boolean): Promise<void> => {
   await updateExercise(exerciseId, { isFavorite });
};

/**
 * Get all exercises accessible to a user (own + family + public)
 */
export const getAllAccessibleExercises = async (userId: string, familyId?: string): Promise<Exercise[]> => {
   const [userExercises, publicExercises, familyExercises] = await Promise.all([
      getUserExercises(userId),
      getPublicExercises(),
      familyId ? getFamilyExercises(familyId) : Promise.resolve([]),
   ]);

   // Combine and deduplicate
   const allExercises = [...userExercises, ...familyExercises, ...publicExercises];
   const uniqueExercises = Array.from(new Map(allExercises.map((ex) => [ex.id, ex])).values());

   return uniqueExercises.sort((a, b) => a.name.localeCompare(b.name));
};
