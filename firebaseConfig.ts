// Import the functions you need from the SDKs you need
import { getApp, getApps, initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyC0RFooG-uKEGaed1ZKSA5LZB8bZ8-Ml-0",
  authDomain: "diego-dce5a.firebaseapp.com",
  projectId: "diego-dce5a",
  storageBucket: "diego-dce5a.firebasestorage.app",
  messagingSenderId: "367390146223",
  appId: "1:367390146223:web:0b2a8b88995a5e90379e5a",
  measurementId: "G-P2S1EVDMLN"
};

// Initialize Firebase
const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
