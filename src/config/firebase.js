// src/config/firebase.js
import firebase from "firebase/compat/app";
import "firebase/compat/auth";
import "firebase/compat/firestore";

// Your Firebase Config
const firebaseConfig = {
  apiKey: "AIzaSyA6NlSb-vk_IKlKGW6AVwxmNezH5c8P4Bc",
  authDomain: "kraft-konnect.firebaseapp.com",
  projectId: "kraft-konnect",
  storageBucket: "kraft-konnect.firebasestorage.app",
  messagingSenderId: "587467429606",
  appId: "1:587467429606:web:741b19197233301f7e4d27"
};

// Initialize Firebase only once
const app = !firebase.apps.length
  ? firebase.initializeApp(firebaseConfig)
  : firebase.app();

// Auth
export const auth = firebase.auth();

// Facebook Provider
export const facebookProvider = new firebase.auth.FacebookAuthProvider();
facebookProvider.addScope("email");
facebookProvider.addScope("public_profile");

// Firestore
export const db = firebase.firestore();

// Fix for “Failed to get document because the client is offline”
db.settings({
  experimentalAutoDetectLongPolling: true
});

export default app;
