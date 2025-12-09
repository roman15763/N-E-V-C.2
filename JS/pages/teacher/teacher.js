import { authService } from '../../services/auth-service.js';

class TeacherPage {
    constructor() {
        this.init();
    }

    async init() {
        const { isAuthenticated, user } = await authService.checkAuth();
        
        if (!isAuthenticated) {
            window.location.href = '/index.html';
            return;
        }

        if (user.role !== 'teacher') {
            window.location.href = authService.getRedirectPath(user.role);
            return;
        }

        this.initPage(user);
    }

    initPage(user) {
        console.log('Викладач зайшов на сторінку:', user.email);
        
        const welcomeElements = document.querySelectorAll('.welcome-title, h1');
        welcomeElements.forEach(el => {
            if (el.tagName === 'H1') {
                el.textContent = `Панель викладача - ${user.fullName || user.email.split('@')[0]}`;
            }
        });
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new TeacherPage();
});