import { getAuth } from "firebase/auth";
import { initializeApp } from "firebase/app";


// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBBIj0Gm4yBMyojfezPbyVD8RIPNrSB2G4",
  authDomain: "simple-smart-deals.firebaseapp.com",
  projectId: "simple-smart-deals",
  storageBucket: "simple-smart-deals.firebasestorage.app",
  messagingSenderId: "497770739800",
  appId: "1:497770739800:web:8fe8ecaaec26c27a9e322d"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);