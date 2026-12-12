// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyB9jJ2w5r4tqm4U1N--f9oTAOjfuvN8Bgw",
  authDomain: "webcam-revamped.firebaseapp.com",
  databaseURL: "https://webcam-revamped-default-rtdb.firebaseio.com",
  projectId: "webcam-revamped",
  storageBucket: "webcam-revamped.firebasestorage.app",
  messagingSenderId: "291581933579",
  appId: "1:291581933579:web:b15cdd85018de05cdd6f0e",
  measurementId: "G-W51EPT8QBD"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
