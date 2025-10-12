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
   apiKey: 'AIzaSyBnsUdxjHqy6gEM60D-POb85nv_FqpJk8U',
   authDomain: 'gymtracker-90177.firebaseapp.com',
   projectId: 'gymtracker-90177',
   storageBucket: 'gymtracker-90177.firebasestorage.app',
   messagingSenderId: '618444144165',
   appId: '1:618444144165:web:46f564149d721095d989cc',
   measurementId: '',
};
