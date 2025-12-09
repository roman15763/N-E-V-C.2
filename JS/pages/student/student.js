import { authService } from '../../services/auth-service.js';

class StudentPage {
    constructor() {
        this.init();
    }

    async init() {
        // Перевіряємо авторизацію
        const { isAuthenticated, user } = await authService.checkAuth();
        
        if (!isAuthenticated) {
            window.location.href = '/index.html';
            return;
        }

        // Перевіряємо роль
        if (user.role !== 'student') {
            window.location.href = authService.getRedirectPath(user.role);
            return;
        }

        // Ініціалізуємо сторінку
        this.initPage(user);
    }

    initPage(user) {
        console.log('Студент зайшов на сторінку:', user.email);
        
        // Оновлюємо привітання
        const welcomeElements = document.querySelectorAll('.welcome-title, h1');
        welcomeElements.forEach(el => {
            if (el.tagName === 'H1' && !el.textContent.includes(user.fullName)) {
                el.textContent = el.textContent.replace('Завантаження...', `Привіт, ${user.fullName || user.email.split('@')[0]}! 👋`);
            }
        });
    }
}

// Автоматично запускаємо
document.addEventListener('DOMContentLoaded', () => {
    new StudentPage();
});