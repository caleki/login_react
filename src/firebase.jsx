// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {getAuth} from "firebase/auth";
const firebaseConfig = {
  apiKey: "AIzaSyCYYs5mBGycV_gGVXpF7JPMCTdGDbtnom4",
  authDomain: "login-react-f9d41.firebaseapp.com",
  projectId: "login-react-f9d41",
  storageBucket: "login-react-f9d41.firebasestorage.app",
  messagingSenderId: "1074638060163",
  appId: "1:1074638060163:web:5e6a290d480eef0bf8b9b6"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth();
export {app, auth};