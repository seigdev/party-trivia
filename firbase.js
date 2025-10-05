// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCxvojTxyNaCZSCA9W1Ki6D7y2kiJrc0xE",
  authDomain: "klarnow.firebaseapp.com",
  projectId: "klarnow",
  storageBucket: "klarnow.firebasestorage.app",
  messagingSenderId: "586555031115",
  appId: "1:586555031115:web:e744f8ebea1b8f5fe497ce",
  measurementId: "G-ETDJRNLJ71",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
