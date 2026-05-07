import { initializeApp } from "firebase/app";
import { getFirestore, Firestore } from "firebase/firestore"; // Firestore type bhi import ki hai


const firebaseConfig = {
  apiKey: "AIzaSyCZkTq8lrX81hZfUGQeSqKwT5Sr8vlOw1g",
  authDomain: "fashionstore-app-3a829.firebaseapp.com",
  projectId: "fashionstore-app-3a829",
  storageBucket: "fashionstore-app-3a829.firebasestorage.app",
  messagingSenderId: "615001374184",
  appId: "1:615001374184:web:12041f8709a30d973c385d",
  measurementId: "G-EDLM1HE0F1"
};
// Firebase initialize karein
const app = initializeApp(firebaseConfig);

// 'db' ko export karein taake index.tsx isay use kar sakay
export const db: Firestore = getFirestore(app);