import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  // Сюда вставь настройки firebaseConfig из Firebase Console
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
