import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyCnwIu5U4xDlNUoZnjdXKXCBTqGScCn4ns",
  authDomain: "film-app-fc60e.firebaseapp.com",
  projectId: "film-app-fc60e",
  storageBucket: "film-app-fc60e.firebasestorage.app",
  messagingSenderId: "590407530177",
  appId: "1:590407530177:web:0ccc2c27b6c44272ce4640",
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const storage = getStorage(app);
