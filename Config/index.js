// Import the functions you need from the SDKs you need
import app from "firebase/compat/app";
import "firebase/compat/auth"; 
import "firebase/compat/database";


// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCMZz0hdbc98yh1jnvbHRFi0CsITPOuMLo",
  authDomain: "mohamedrommene-2003.firebaseapp.com",
  databaseURL: "https://mohamedrommene-2003-default-rtdb.firebaseio.com",
  projectId: "mohamedrommene-2003",
  storageBucket: "mohamedrommene-2003.firebasestorage.app",
  messagingSenderId: "1004845659960",
  appId: "1:1004845659960:web:641aa151c90ee7e8aff3cd"


};

// Initialize Firebase
const firebase = app.initializeApp(firebaseConfig);
export default firebase;

