import Constants from 'expo-constants';

export interface FirebaseConfig {
  apiKey: string;
  authDomain: string;
  projectId: string;
  storageBucket: string;
  messagingSenderId: string;
  appId: string;
  measurementId?: string;
}

const getFirebaseConfig = (): FirebaseConfig => {
  const firebase = Constants.expoConfig?.extra?.firebase as Partial<FirebaseConfig> | undefined;

  if (!firebase) {
    throw new Error('Firebase configuration is missing from Expo config.');
  }

  const {
    apiKey,
    authDomain,
    projectId,
    storageBucket,
    messagingSenderId,
    appId,
    measurementId,
  } = firebase;

  if (!apiKey || !authDomain || !projectId || !storageBucket || !messagingSenderId || !appId) {
    throw new Error('Incomplete Firebase configuration. Please verify environment variables.');
  }

  return {
    apiKey,
    authDomain,
    projectId,
    storageBucket,
    messagingSenderId,
    appId,
    measurementId,
  };
};

export const firebaseConfig = getFirebaseConfig();
