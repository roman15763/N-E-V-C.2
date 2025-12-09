// Головний файл ініціалізації
document.addEventListener('DOMContentLoaded', function() {
    console.log('Студентська система завантажена');
    
    // Ініціалізуємо додаткові функції
    initGlobalFeatures();
});

// Глобальні функції
function initGlobalFeatures() {
    // Можна додати загальні функції, наприклад:
    // - Обробники подій
    // - Сповіщення
    // - Завантаження даних
    console.log('Глобальні функції ініціалізовані');
}

// Утиліти
function showNotification(message, type = 'info') {
    // Функція для показу сповіщень
    console.log(`Сповіщення [${type}]: ${message}`);
}

// Експортуємо для використання в інших файлах
window.App = {
    initGlobalFeatures,
    showNotification
};