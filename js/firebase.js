// js/firebase.js

// Імпортуємо необхідні функції з Firebase SDK
import { initializeApp } from "https://www.gstatic.com/firebasejs/9.6.7/firebase-app.js";
import { getAuth, GoogleAuthProvider } from "https://www.gstatic.com/firebasejs/9.6.7/firebase-auth.js";

const firebaseConfig = {
    apiKey: "AIzaSyDxhjc7OfunYt4LrQTBFtsggXWEp0xgR6M",
    authDomain: "bodyachepwebsite4.firebaseapp.com",
    projectId: "bodyachepwebsite4",
    storageBucket: "bodyachepwebsite4.firebasestorage.app",
    messagingSenderId: "737853988712",
    appId: "1:737853988712:web:5abce6ae4dc83010ec40dd",
    measurementId: "G-VDSLYH0J00"
};

// Ініціалізуємо додаток
const app = initializeApp(firebaseConfig);

// Створюємо та експортуємо сервіси для використання в інших файлах
export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();