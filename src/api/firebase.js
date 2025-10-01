import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAG-XBtYGrZ80vOqTSA3AfTSlmFlTwkS8Q",
  authDomain: "desarrollo-movil-b20c8.firebaseapp.com",
  projectId: "desarrollo-movil-b20c8",
  storageBucket: "desarrollo-movil-b20c8.firebasestorage.app",
  messagingSenderId: "764833829565",
  appId: "1:764833829565:web:78146d18462308a1cc9dd4"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { db };