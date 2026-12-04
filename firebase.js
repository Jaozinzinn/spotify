import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
// COLE AQUI o firebaseConfig do SEU projeto
 const firebaseConfig = {
    apiKey: "AIzaSyBN-yCtIJBN9--LJMiRfvowLiBFGKvI6l4",
    authDomain: "jlspotify.firebaseapp.com",
    projectId: "jlspotify",
    storageBucket: "jlspotify.firebasestorage.app",
    messagingSenderId: "323734201622",
    appId: "1:323734201622:web:d9cd82a2b770f5a5a9dc37",
    measurementId: "G-J8YJ028PKT"
  };

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);