// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {getAuth} from 'firebase/auth'
import {getFirestore} from "firebase/firestore"
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBfCpTHL78wyT_PyMEsP5tn5TnNkp5MvTY",
  authDomain: "practice-firebase-c61ab.firebaseapp.com",
  projectId: "practice-firebase-c61ab",
  storageBucket: "practice-firebase-c61ab.firebasestorage.app",
  messagingSenderId: "436086129296",
  appId: "1:436086129296:web:6b05991d0bbb12d6cc4e15",
  measurementId: "G-XL1JQC6HQD"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const auth = getAuth(app)

const db = getFirestore(app)


export {auth , db}