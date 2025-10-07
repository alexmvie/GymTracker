import { initializeApp, getApps, FirebaseApp } from 'firebase/app';
import { Auth, getAuth } from 'firebase/auth';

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
  
  // For Expo/React Native, we use the standard getAuth
  // Persistence is handled automatically by Firebase SDK
  firebaseAuth = getAuth(app);

  return firebaseAuth;
};
