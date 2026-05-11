import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBr3fgHkFVDFlLz8Cgp3qyikzoh8M9-xdU",
  authDomain: "harshpreet-portfolio.firebaseapp.com",
  projectId: "harshpreet-portfolio",
  storageBucket: "harshpreet-portfolio.firebasestorage.app",
  messagingSenderId: "154417298764",
  appId: "1:154417298764:web:4d427321859ff3d65ea3e9",
  measurementId: "G-SMTYCCJ5M4"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// EXPORT Authentication and Database (This is what fixes your error!)
export const auth = getAuth(app);
export const db = getFirestore(app);