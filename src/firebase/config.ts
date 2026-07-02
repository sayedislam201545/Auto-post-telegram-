import { initializeApp, getApps, getApp } from 'firebase/app';
import { getDatabase } from 'firebase/database';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "AIzaSyAkr5p1RAHUqahMCYQ2RVecmE77UiZ0GyU",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "jamalpur-65b5f.firebaseapp.com",
  databaseURL: import.meta.env.VITE_FIREBASE_DATABASE_URL || "https://jamalpur-65b5f-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "jamalpur-65b5f",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "jamalpur-65b5f.firebasestorage.app",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "915414441647",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "1:915414441647:web:2e2d109e05e05ae103fe5a",
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID || "G-6H2S73DK80"
};

// Initialize Firebase only if config is valid (to avoid crash if not setup)
const isConfigValid = !!firebaseConfig.apiKey;

export const app = getApps().length === 0 && isConfigValid ? initializeApp(firebaseConfig) : (isConfigValid ? getApp() : null);
export const database = app ? getDatabase(app) : null;
