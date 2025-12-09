import { authService } from '../../services/auth-service.js';

class AdminPage {
    constructor() {
        this.init();
    }

    async init() {
        const { isAuthenticated, user } = await authService.checkAuth();
        
        if (!isAuthenticated) {
            window.location.href = '/index.html';
            return;
        }

        if (user.role !== 'admin') {
            window.location.href = authService.getRedirectPath(user.role);
            return;
        }

        this.initPage(user);
    }

    initPage(user) {
        console.log('Адмін зайшов на сторінку:', user.email);
        
        const welcomeElements = document.querySelectorAll('.welcome-title, h1');
        welcomeElements.forEach(el => {
            if (el.tagName === 'H1') {
                el.textContent = `Панель адміністратора - ${user.fullName || user.email.split('@')[0]}`;
            }
        });
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new AdminPage();
});