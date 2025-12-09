/**
 * Універсальний модуль для виходу з акаунта
 * Працює для всіх ролей: студент, викладач, адмін
 */

// Функція для безпечного виходу
async function performLogout() {
    try {
        // Перевіряємо чи Firebase доступний
        if (typeof firebase === 'undefined') {
            throw new Error('Firebase SDK не завантажено');
        }
        
        if (!firebase.apps.length) {
            throw new Error('Firebase не ініціалізовано');
        }
        
        // Виконуємо вихід з Firebase Authentication
        await firebase.auth().signOut();
        
        // Очищаємо локальне сховище
        localStorage.removeItem('user');
        localStorage.removeItem('userData');
        
        // Додатково очищаємо sessionStorage
        sessionStorage.clear();
        
        console.log('Користувач успішно вийшов з системи');
        
        // Перенаправляємо на головну сторінку
        setTimeout(() => {
            // Визначаємо правильний шлях
            let redirectPath = '/index.html';
            
            // Якщо ми в підпапці, повертаємося на рівень вище
            if (window.location.pathname.includes('/PAGES/')) {
                redirectPath = '../../../index.html';
            } else if (window.location.pathname.includes('/STUDENT/') || 
                      window.location.pathname.includes('/ADMIN/') || 
                      window.location.pathname.includes('/TEACHER/')) {
                redirectPath = '../../index.html';
            }
            
            window.location.href = redirectPath;
        }, 300);
        
    } catch (error) {
        console.error('Помилка при виході:', error);
        
        // Різні повідомлення для різних помилок
        let errorMessage = 'Не вдалося вийти. Спробуйте ще раз.';
        
        if (error.message.includes('Firebase')) {
            errorMessage = 'Проблема з підключенням до сервера. Перевірте інтернет.';
        } else if (error.message.includes('network')) {
            errorMessage = 'Проблема з мережевим з\'єднанням.';
        }
        
        alert(errorMessage);
        
        // Можна також спробувати просто очистити localStorage і перенаправити
        localStorage.removeItem('user');
        window.location.href = '/index.html';
    }
}

// Функція для ініціалізації кнопки виходу
function initLogoutButton() {
    const logoutBtn = document.getElementById('logout-btn');
    
    if (!logoutBtn) {
        // console.log('Кнопка виходу не знайдена на цій сторінці');
        return;
    }
    
    // Додаємо обробник події
    logoutBtn.addEventListener('click', async (event) => {
        event.preventDefault();
        
        // Підтвердження виходу
        const confirmed = confirm('Ви впевнені, що хочете вийти з акаунта?');
        
        if (!confirmed) {
            return;
        }
        
        // Блокуємо кнопку під час виходу
        const originalText = logoutBtn.innerHTML;
        logoutBtn.innerHTML = '<span>Вихід...</span>';
        logoutBtn.disabled = true;
        
        try {
            await performLogout();
        } finally {
            // На всякий випадок відновлюємо кнопку
            logoutBtn.innerHTML = originalText;
            logoutBtn.disabled = false;
        }
    });
}

// Функція для створення динамічної кнопки виходу
function createLogoutButton(containerId = 'logout-container', styles = {}) {
    const container = document.getElementById(containerId);
    
    if (!container) {
        console.warn(`Контейнер з ID "${containerId}" не знайдено`);
        return null;
    }
    
    // Створюємо кнопку
    const logoutBtn = document.createElement('button');
    logoutBtn.id = 'logout-btn';
    logoutBtn.className = 'logout-btn';
    
    // Застосовуємо кастомні стилі
    Object.assign(logoutBtn.style, styles);
    
    // Вміст кнопки
    logoutBtn.innerHTML = `
        <span class="logout-icon">🚪</span>
        <span class="logout-text">Вийти з акаунта</span>
    `;
    
    // Додаємо кнопку в контейнер
    container.appendChild(logoutBtn);
    
    // Ініціалізуємо обробник
    initLogoutButton();
    
    return logoutBtn;
}

// Функція для перевірки авторизації
function checkAuth() {
    const user = localStorage.getItem('user');
    
    if (!user) {
        // Якщо користувача немає, можна перенаправити на сторінку входу
        if (!window.location.pathname.includes('index.html')) {
            // window.location.href = '/index.html';
        }
        return null;
    }
    
    try {
        return JSON.parse(user);
    } catch (error) {
        console.error('Помилка парсингу даних користувача:', error);
        localStorage.removeItem('user');
        return null;
    }
}

// Функція для отримання інформації про користувача
function getUserInfo() {
    const user = checkAuth();
    
    if (user) {
        return {
            name: user.fullName || user.email?.split('@')[0] || 'Користувач',
            role: user.role || 'unknown',
            email: user.email || 'Не вказано'
        };
    }
    
    return null;
}

// Автоматична ініціалізація при завантаженні сторінки
document.addEventListener('DOMContentLoaded', function() {
    // Ініціалізуємо кнопку виходу, якщо вона є на сторінці
    initLogoutButton();
    
    // Додатково можна показати інформацію про користувача
    const userInfo = getUserInfo();
    if (userInfo) {
        // console.log(`Користувач: ${userInfo.name}, Роль: ${userInfo.role}`);
        
        // Оновлюємо заголовок сторінки
        const welcomeElements = document.querySelectorAll('.user-name, .welcome-title');
        welcomeElements.forEach(element => {
            if (element.textContent.includes('Завантаження') || element.textContent.trim() === '') {
                element.textContent = `Привіт, ${userInfo.name}!`;
            }
        });
    }
});

// Експортуємо функції для використання в модулях
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        performLogout,
        initLogoutButton,
        createLogoutButton,
        checkAuth,
        getUserInfo
    };
}