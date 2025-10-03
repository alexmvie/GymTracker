import { initializeApp, getApps, FirebaseApp } from 'firebase/app';
import { 
  Auth, 
  getAuth, 
  initializeAuth,
  browserLocalPersistence 
} from 'firebase/auth';
import AsyncStorage from '@react-native-async-storage/async-storage';

import { firebaseConfig } from '../../../config/firebase';

let firebaseApp: FirebaseApp | null = null;
let firebaseAuth: Auth | null = null;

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
    firebaseAuth = getAuth(app);
  } catch (error) {
    // Use browser persistence for now; React Native persistence requires @react-native-firebase
    firebaseAuth = initializeAuth(app, {
      persistence: browserLocalPersistence,
    });
  }

  return firebaseAuth;
};
