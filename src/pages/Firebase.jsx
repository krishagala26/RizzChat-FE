// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDZKTS8Sk5QBwKzt30MVgIKlv_wVdB6Be8",
  authDomain: "auth-2607.firebaseapp.com",
  projectId: "auth-2607",
  storageBucket: "auth-2607.firebasestorage.app",
  messagingSenderId: "336198034391",
  appId: "1:336198034391:web:b62a9b2d8869b2c012a192",
  measurementId: "G-RQ868ZG2VE"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);




export default app;
