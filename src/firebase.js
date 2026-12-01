import { initializeApp } from "firebase/app";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyBMu7TsH9S0lh4wwceDvJfogecrXOlf9x4",
  authDomain: "aktu-helper-139df.firebaseapp.com",
  projectId: "aktu-helper-139df",
  storageBucket: "aktu-helper-139df.firebasestorage.app",
  messagingSenderId: "871592546806",
  appId: "1:871592546806:web:207d0c47a938f5fe8af7d7",
};

const app = initializeApp(firebaseConfig);

export const storage = getStorage(app);