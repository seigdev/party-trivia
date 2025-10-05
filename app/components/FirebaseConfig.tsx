// Firebase client-side configuration for file uploads
import { initializeApp } from "firebase/app";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyCxvojTxyNaCZSCA9W1Ki6D7y2kiJrc0xE",
  authDomain: "klarnow.firebaseapp.com",
  projectId: "klarnow",
  storageBucket: "klarnow.firebasestorage.app",
  messagingSenderId: "586555031115",
  appId: "1:586555031115:web:e744f8ebea1b8f5fe497ce",
  measurementId: "G-ETDJRNLJ71",
};

const app = initializeApp(firebaseConfig);
export const storage = getStorage(app);
