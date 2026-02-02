// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "student-dashboard-fa36e.firebaseapp.com",
  projectId: "student-dashboard-fa36e",
  storageBucket: "student-dashboard-fa36e.firebasestorage.app",
  messagingSenderId: "488642005152",
  appId: "1:488642005152:web:7dd902721c785a908261c5",
  measurementId: "G-ZDDW4L69TZ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);