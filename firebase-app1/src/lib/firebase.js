// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBXdHzCRxMfW05AAbvA7wW9R8gejDa5kTc",
  authDomain: "fir-app1-be42e.firebaseapp.com",
  projectId: "fir-app1-be42e",
  storageBucket: "fir-app1-be42e.firebasestorage.app",
  messagingSenderId: "1013633358863",
  appId: "1:1013633358863:web:f20ffcf67705f1e4c0977a",
  measurementId: "G-VLY496TZZF"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);