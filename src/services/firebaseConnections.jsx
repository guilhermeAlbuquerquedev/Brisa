import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBGDSfBNm4U2J5C4QVD411igVZg8CFqiw0",
  authDomain: "brisa-bed43.firebaseapp.com",
  projectId: "brisa-bed43",
  storageBucket: "brisa-bed43.firebasestorage.app",
  messagingSenderId: "452434948385",
  appId: "1:452434948385:web:33395b6b11a98a8a5ace60",
  measurementId: "G-MXRLKPZ7DY"
};

const firebaseApp = initializeApp(firebaseConfig)

const db = getFirestore(firebaseApp)
const auth = getAuth(firebaseApp)

export { db, auth }