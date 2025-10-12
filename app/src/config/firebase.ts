export interface FirebaseConfig {
   apiKey: string;
   authDomain: string;
   projectId: string;
   storageBucket: string;
   messagingSenderId: string;
   appId: string;
   measurementId?: string;
}

// GymTracker Firebase Project Configuration
// Email/Password authentication is enabled
// Get your config from: https://console.firebase.google.com/project/gymtracker-90177/settings/general/
export const firebaseConfig: FirebaseConfig = {
   apiKey: 'AIzaSyBnsukjHwyGqtMk0D-PQSBSNv_FgpJKBU',
   authDomain: 'gymtracker-90177.firebaseapp.com',
   projectId: 'gymtracker-90177',
   storageBucket: 'gymtracker-90177.firebasestorage.app',
   messagingSenderId: '61044414165',
   appId: '1:61044414165:web:46f56a1fEa3210950d89cc',
   measurementId: '',
};
