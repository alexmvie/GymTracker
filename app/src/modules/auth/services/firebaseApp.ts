import { initializeApp, getApps, FirebaseApp } from 'firebase/app';
import { Auth, initializeAuth, getAuth, getReactNativePersistence } from 'firebase/auth';
import { Firestore, getFirestore } from 'firebase/firestore';
import AsyncStorage from '@react-native-async-storage/async-storage';

import { firebaseConfig } from '../../../config/firebase';

let firebaseApp: FirebaseApp | null = null;
let firebaseAuth: Auth | null = null;
let firebaseFirestore: Firestore | null = null;

export const getFirebaseApp = (): FirebaseApp => {
   if (firebaseApp) {
      return firebaseApp;
   }

   if (!getApps().length) {
      firebaseApp = initializeApp(firebaseConfig);
   } else {
      firebaseApp = getApps()[0];
   }

   return firebaseApp;
};

export const getFirebaseAuth = (): Auth => {
   if (firebaseAuth) {
      return firebaseAuth;
   }

   const app = getFirebaseApp();

   try {
      // Try to get existing auth instance first
      firebaseAuth = getAuth(app);
   } catch (error) {
      // If no auth instance exists, initialize with AsyncStorage persistence
      // This ensures auth state persists between app sessions
      firebaseAuth = initializeAuth(app, {
         persistence: getReactNativePersistence(AsyncStorage),
      });
   }

   return firebaseAuth;
};

export const getFirebaseFirestore = (): Firestore => {
   if (firebaseFirestore) {
      return firebaseFirestore;
   }

   const app = getFirebaseApp();
   firebaseFirestore = getFirestore(app);

   return firebaseFirestore;
};
