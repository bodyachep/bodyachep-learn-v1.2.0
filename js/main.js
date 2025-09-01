// js/main.js

// Імпортуємо вже готові сервіси з нашого файлу firebase.js
import { auth, provider } from './firebase.js';

// Імпортуємо необхідні функції для роботи з автентифікацією
import { 
    signInWithPopup, 
    signOut, 
    onAuthStateChanged 
} from "https://www.gstatic.com/firebasejs/9.6.7/firebase-auth.js";


// --- РОБОТА З ЕЛЕМЕНТАМИ НА СТОРІНЦІ ---
const authContainer = document.getElementById('auth-container');
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mainNav = document.getElementById('main-nav');

// --- ЛОГІКА АВТЕНТИФІКАЦІЇ ---

// Функція для входу
function login() {
    signInWithPopup(auth, provider)
        .then((result) => {
            console.log("Успішний вхід:", result.user);
        })
        .catch((error) => {
            console.error("Помилка входу:", error.message);
            alert("Не вдалося увійти. Перевірте консоль розробника (F12) на наявність помилок.");
        });
}

// Функція для виходу
function logout() {
    signOut(auth)
        .then(() => {
            console.log("Успішний вихід.");
        })
        .catch((error) => {
            console.error("Помилка виходу:", error);
        });
}

// --- ГОЛОВНА ЛОГІКА: СЛІДКУВАННЯ ЗА СТАНОМ КОРИСТУВАЧА ---
onAuthStateChanged(auth, (user) => {
    if (user) {
        // Якщо користувач увійшов
        authContainer.innerHTML = `
            <div class="user-profile">
                <img src="${user.photoURL}" alt="User Avatar" class="user-avatar">
                <span>${user.displayName}</span>
                <button id="logout-btn" class="btn-logout">Вийти</button>
            </div>
        `;
        document.getElementById('logout-btn').addEventListener('click', logout);
    } else {
        // Якщо користувач вийшов
        authContainer.innerHTML = `
            <button id="login-btn" class="btn btn-primary">Увійти через Google</button>
        `;
        document.getElementById('login-btn').addEventListener('click', login);
    }
});

// --- ЛОГІКА ДЛЯ МОБІЛЬНОГО МЕНЮ ---
mobileMenuBtn.addEventListener('click', () => {
    mainNav.classList.toggle('nav-open');
});