import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyA7ymW2j3RBdrEPzfFPpZ7yafwoZ6IOrr0",
  authDomain: "projetotcc-67.firebaseapp.com",
  projectId: "projetotcc-67",
  storageBucket: "projetotcc-67.firebasestorage.app",
  messagingSenderId: "705658503886",
  appId: "1:705658503886:web:c835ff0e5d462896e8c69f",
  measurementId: "G-XEEPGNXV5R"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);