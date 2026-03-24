import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDUf2TmrQkLZwHq-r8O5BU6tjb9NxZrkoo",
  authDomain: "locabuild-196c1.firebaseapp.com",
  projectId: "locabuild-196c1",
  storageBucket: "locabuild-196c1.firebasestorage.app",
  messagingSenderId: "200439893761",
  appId: "1:200439893761:web:88d8b9cae250ce4ccc9500",
  measurementId: "G-JW0CZ2Y8KF"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
