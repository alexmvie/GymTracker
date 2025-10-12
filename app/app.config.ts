const name = 'GymTracker';
const slug = 'gymtracker';

// Hardcoded for Expo Go compatibility (dotenv doesn't work in Expo Go)
const firebaseConfig = {
   apiKey: process.env.EXPO_PUBLIC_FIREBASE_API_KEY || 'AIzaSyBnsUdxjHqy6gEM60D-POb85nv_FqpJk8U',
   authDomain: process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN || 'gymtracker-90177.firebaseapp.com',
   projectId: process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID || 'gymtracker-90177',
   storageBucket: process.env.EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET || 'gymtracker-90177.firebasestorage.app',
   messagingSenderId: process.env.EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || '618444144165',
   appId: process.env.EXPO_PUBLIC_FIREBASE_APP_ID || '1:618444144165:web:46f564149d721095d989cc',
   measurementId: process.env.EXPO_PUBLIC_FIREBASE_MEASUREMENT_ID || '',
};

export default {
   expo: {
      name,
      slug,
      version: '1.0.0',
      orientation: 'portrait',
      icon: './assets/icon.png',
      userInterfaceStyle: 'light',
      newArchEnabled: true,
      splash: {
         image: './assets/splash-icon.png',
         resizeMode: 'contain',
         backgroundColor: '#ffffff',
      },
      ios: {
         supportsTablet: true,
      },
      android: {
         adaptiveIcon: {
            foregroundImage: './assets/adaptive-icon.png',
            backgroundColor: '#ffffff',
         },
         edgeToEdgeEnabled: true,
         predictiveBackGestureEnabled: false,
      },
      web: {
         favicon: './assets/favicon.png',
      },
      extra: {
         firebase: firebaseConfig,
      },
   },
};
