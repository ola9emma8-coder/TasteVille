import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCIGZZLZDTrDlKqnrI90WnlydfdwmP5CNk",
  authDomain: "tasteville-3915f.firebaseapp.com",
  projectId: "tasteville-3915f",
  storageBucket: "tasteville-3915f.firebasestorage.app",
  messagingSenderId: "1041080451517",
  appId: "1:1041080451517:web:49d90eec2022b1a5ead2d4"
};
const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);