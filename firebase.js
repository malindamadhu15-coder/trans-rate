// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from 'firebase/firestore';
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyA2jZKniZyuc7OEV6Pfi0sqd3l0cRB8dN8",
  authDomain: "trans-rate-314ec.firebaseapp.com",
  projectId: "trans-rate-314ec",
  storageBucket: "trans-rate-314ec.firebasestorage.app",
  messagingSenderId: "102856441169",
  appId: "1:102856441169:web:461c9d2c8d320d9b3b2770"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { db };