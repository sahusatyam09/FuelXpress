import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyD2kGspz1LWv2Hg9-NVArAqerNAe8wrYf4",
  authDomain: "fuelxpress-6bf9f.firebaseapp.com",
  projectId: "fuelxpress-6bf9f",
  storageBucket: "fuelxpress-6bf9f.firebasestorage.app",
  messagingSenderId: "439359096591",
  appId: "1:439359096591:web:2815ce1bede3279024207a",
  measurementId: "G-BEBGED2PP7"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();

let analytics = null;
if (typeof window !== "undefined") {
  try {
    analytics = getAnalytics(app);
  } catch (err) {
    console.warn("Firebase Analytics could not be initialized:", err.message);
  }
}

export { auth, googleProvider, analytics };
