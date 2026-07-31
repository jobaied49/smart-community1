import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDPVajDC4M6y7HS5tP9zW6Ybo_xWVyUAeA",
  authDomain: "smart-community-784b2.firebaseapp.com",
  projectId: "smart-community-784b2",
  storageBucket: "smart-community-784b2.firebasestorage.app",
  messagingSenderId: "1022557176359",
  appId: "1:1022557176359:web:4fb56d7a7c68c9f70dc402",
  measurementId: "G-RX7T8G3NYK",
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export default app;