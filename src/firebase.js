import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore"; 

const firebaseConfig = {
  apiKey: "AIzaSyBJm4d5PtsIbBY_ulILYN_KvsGbf8FbUSo",
  authDomain: "soulinresin-7b51e.firebaseapp.com",
  projectId: "soulinresin-7b51e",
  storageBucket: "soulinresin-7b51e.firebasestorage.app",
  messagingSenderId: "1010502578837",
  appId: "1:1010502578837:web:b7a317b51d86b1a0a8619c"
};


const app = initializeApp(firebaseConfig);


export const db = getFirestore(app);