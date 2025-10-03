const name = 'GymTracker';
const slug = 'gymtracker';

// Hardcoded for Expo Go compatibility (dotenv doesn't work in Expo Go)
const firebaseConfig = {
  apiKey: 'AIzaSyBnsukjHwyGqtMk0D-PQSBSNv_FgpJKBU',
  authDomain: 'gymtracker-90177.firebaseapp.com',
  projectId: 'gymtracker-90177',
  storageBucket: 'gymtracker-90177.firebasestorage.app',
  messagingSenderId: '61044414165',
  appId: '1:61044414165:web:46f56a1fEa3210950d89cc',
  measurementId: '',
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
