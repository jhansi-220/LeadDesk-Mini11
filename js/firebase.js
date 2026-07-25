import { initializeApp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";

import {
  getFirestore,
  collection,
  addDoc,
  getDocs,
  updateDoc,
  doc,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

import {
  getAuth,
  signInWithEmailAndPassword,
  onAuthStateChanged,
  signOut
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyA9T2QQQQF57zSCjvhj1QBZhw9Gnn6yNa0",
  authDomain: "leaddesk-mini-7e086.firebaseapp.com",
  projectId: "leaddesk-mini-7e086",
  storageBucket: "leaddesk-mini-7e086.firebasestorage.app",
  messagingSenderId: "535762679887",
  appId: "1:535762679887:web:d00e83889fc5243841523a"
};

const app = initializeApp(firebaseConfig);

const db = getFirestore(app);
const auth = getAuth(app);

export {
  db,
  auth,
  collection,
  addDoc,
  getDocs,
  updateDoc,
  doc,
  serverTimestamp,
  signInWithEmailAndPassword,
  onAuthStateChanged,
  signOut
};