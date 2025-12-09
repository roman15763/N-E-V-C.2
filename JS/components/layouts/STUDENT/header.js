// Функція для оновлення інформації користувача в хедері
function updateStudentInfo() {
    try {
        // Отримуємо користувача з localStorage
        const userStr = localStorage.getItem('user');
        
        if (!userStr) {
            console.log('Користувача не знайдено');
            return;
        }
        
        const user = JSON.parse(userStr);
        
        // Оновлюємо ім'я
        const nameElement = document.querySelector('.user-info .name');
        if (nameElement) {
            nameElement.textContent = user.fullName || user.email.split('@')[0] || 'Студент';
        }
        
        // Оновлюємо групу
        const roleElement = document.querySelector('.user-info .role');
        if (roleElement) {
            const group = user.group || 'Група не вказана';
            roleElement.textContent = `Студент | ${group}`;
        }
        
        console.log('Інформацію оновлено:', user.fullName, user.group);
        
    } catch (error) {
        console.error('Помилка оновлення інформації:', error);
    }
}

// Функція для завантаження хедера
function loadHeader() {
    // Завантажуємо хедер
    fetch('../../COMPONENTS/STUDENT/header.html')
        .then(response => response.text())
        .then(html => {
            const headerContainer = document.getElementById('header');
            if (headerContainer) {
                headerContainer.innerHTML = html;
                // Після завантаження оновлюємо інформацію
                updateStudentInfo();
            }
        })
        .catch(error => {
            console.error('Помилка завантаження хедера:', error);
        });
}

// Запускаємо при завантаженні сторінки
document.addEventListener('DOMContentLoaded', loadHeader);