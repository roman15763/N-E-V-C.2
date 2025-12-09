// Просте працююче бургер-меню (покращена версія)
function initBurgerMenu() {
    console.log('Ініціалізація бургер-меню...');
    
    setTimeout(() => {
        const burgerBtn = document.getElementById('burgerMenuBtn');
        const sidebar = document.getElementById('sidebar');
        
        if (!burgerBtn || !sidebar) {
            console.error('Елементи бургер-меню не знайдені');
            return;
        }
        
        // Додаємо клас для мобільної версії
        sidebar.classList.add('mobile-sidebar');
        
        // Створюємо оверлей для затемнення фону
        createSidebarOverlay();
        
        // Обробник кліку
        burgerBtn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            
            const isOpen = sidebar.classList.contains('active');
            
            if (isOpen) {
                closeSidebar(sidebar, burgerBtn);
            } else {
                openSidebar(sidebar, burgerBtn);
            }
        });
        
        // Закриваємо меню при кліку на пункт (для мобільних)
        const menuItems = document.querySelectorAll('.menu-item');
        menuItems.forEach(item => {
            item.addEventListener('click', () => {
                if (window.innerWidth <= 767) {
                    closeSidebar(sidebar, burgerBtn);
                }
            });
        });
        
        // Закриваємо при кліку на оверлей
        document.addEventListener('click', function(e) {
            const overlay = document.querySelector('.sidebar-overlay');
            if (overlay && overlay.contains(e.target) && window.innerWidth <= 767) {
                closeSidebar(sidebar, burgerBtn);
            }
        });
        
        // Автоматично закриваємо на десктопі
        window.addEventListener('resize', function() {
            if (window.innerWidth > 767 && sidebar.classList.contains('active')) {
                closeSidebar(sidebar, burgerBtn);
            }
        });
        
        console.log('Бургер-меню ініціалізовано');
    }, 100);
}

// Функція для створення оверлею
function createSidebarOverlay() {
    // Перевіряємо, чи оверлей вже існує
    if (!document.querySelector('.sidebar-overlay')) {
        const overlay = document.createElement('div');
        overlay.className = 'sidebar-overlay';
        overlay.style.cssText = `
            display: none;
            position: fixed;
            top: 80px;
            left: 0;
            right: 0;
            bottom: 60px;
            background: rgba(0, 0, 0, 0.5);
            z-index: 1000;
            backdrop-filter: blur(2px);
        `;
        document.body.appendChild(overlay);
    }
}

// Функція відкриття сайдбара
function openSidebar(sidebar, burgerBtn) {
    sidebar.classList.add('active');
    burgerBtn.innerHTML = '<div class="burger-icon">✕</div>';
    burgerBtn.classList.add('active');
    document.body.style.overflow = 'hidden';
    
    const overlay = document.querySelector('.sidebar-overlay');
    if (overlay) overlay.style.display = 'block';
}

// Функція закриття сайдбара
function closeSidebar(sidebar, burgerBtn) {
    sidebar.classList.remove('active');
    burgerBtn.innerHTML = '<div class="burger-icon">☰</div>';
    burgerBtn.classList.remove('active');
    document.body.style.overflow = 'auto';
    
    const overlay = document.querySelector('.sidebar-overlay');
    if (overlay) overlay.style.display = 'none';
}

// Експортуємо
if (typeof window !== 'undefined') {
    window.initBurgerMenu = initBurgerMenu;
    window.openSidebar = openSidebar;
    window.closeSidebar = closeSidebar;
}

// Запускаємо при завантаженні
document.addEventListener('DOMContentLoaded', initBurgerMenu);