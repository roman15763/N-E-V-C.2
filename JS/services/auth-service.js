// Імпортуємо конфігурацію
import { auth, db } from '../config/firebase-config.js';

class AuthService {
    constructor() {
        this.auth = auth;
        this.db = db;
    }

    // Перевірка чи користувач залогінений
    async checkAuth() {
        return new Promise((resolve) => {
            this.auth.onAuthStateChanged(async (firebaseUser) => {
                if (firebaseUser) {
                    // Отримуємо дані з Firestore
                    const userDoc = await this.db.collection('users').doc(firebaseUser.uid).get();
                    
                    if (userDoc.exists) {
                        const userData = userDoc.data();
                        const user = {
                            uid: firebaseUser.uid,
                            email: firebaseUser.email,
                            ...userData
                        };
                        
                        localStorage.setItem('user', JSON.stringify(user));
                        resolve({ isAuthenticated: true, user });
                    } else {
                        resolve({ isAuthenticated: false, user: null });
                    }
                } else {
                    localStorage.removeItem('user');
                    resolve({ isAuthenticated: false, user: null });
                }
            });
        });
    }

    // Отримання поточного користувача
    getCurrentUser() {
        const userStr = localStorage.getItem('user');
        return userStr ? JSON.parse(userStr) : null;
    }

    // Вихід
    async logout() {
        await this.auth.signOut();
        localStorage.removeItem('user');
        window.location.href = '/index.html';
    }

    // Отримання шляху для перенаправлення
    getRedirectPath(role) {
        const paths = {
            'student': '/PAGES/STUDENT/dashboard.html',
            'teacher': '/PAGES/TEACHER/dashboard.html',
            'admin': '/PAGES/ADMIN/dashboard.html'
        };
        return paths[role] || '/index.html';
    }
}

// Експортуємо єдиний екземпляр
export const authService = new AuthService();