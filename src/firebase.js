import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCiJRE7lyDh8sIBQ29NrxdRpEI60wikoVU",
  authDomain: "weather-app-auth-38eac.firebaseapp.com",
  projectId: "weather-app-auth-38eac",
  storageBucket: "weather-app-auth-38eac.firebasestorage.app",
  messagingSenderId: "972525592804",
  appId: "1:972525592804:web:883c0300a5f4cdab6dccf1",
  measurementId: "G-VD9WHC8JQR"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const analytics = getAnalytics(app);

// Export Auth & Google Provider
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
