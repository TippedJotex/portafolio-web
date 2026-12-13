// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBBI2lQTxkhbApndvDIBrMFsWkFzBhm4QA",
  authDomain: "portafolio-web-4153e.firebaseapp.com",
  projectId: "portafolio-web-4153e",
  storageBucket: "portafolio-web-4153e.firebasestorage.app",
  messagingSenderId: "787979413392",
  appId: "1:787979413392:web:d9e16a0ab50d7288fcf515",
  measurementId: "G-CZMF9DJXR4"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);