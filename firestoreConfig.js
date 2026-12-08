// FIREBASE SETUP
// Connect the app to the Firebase project and its Firestore database
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

// Project settings copied from the Firebase console
const firebaseConfig = {
  apiKey: "AIzaSyARgVn9c3h9k1mO1_MRPy2nMTBY7FpsPTY",
  authDomain: "ca-2-b00176013.firebaseapp.com",
  projectId: "ca-2-b00176013",
  storageBucket: "ca-2-b00176013.firebasestorage.app",
  messagingSenderId: "602025610664",
  appId: "1:602025610664:web:fd75f775fd95e93cc8a19d",
  measurementId: "G-3VQ0T2X8SJ"
};

// Start Firebase with these settings
const app = initializeApp(firebaseConfig);

// Share the database with the rest of the app
export const db = getFirestore(app);