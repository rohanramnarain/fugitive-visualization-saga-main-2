
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// Add other Firebase services as needed
// import { getAnalytics } from "firebase/analytics";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDwOOYlxgAN4_NfF_c6US5F9ZQsuEtK4hs",
  authDomain: "rohanramnarainsportfolio.firebaseapp.com",
  projectId: "rohanramnarainsportfolio",
  storageBucket: "rohanramnarainsportfolio.firebasestorage.app",
  messagingSenderId: "1053003702466",
  appId: "1:1053003702466:web:afd53af11c2e67b1971b5b"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// const analytics = getAnalytics(app);

export default app;
