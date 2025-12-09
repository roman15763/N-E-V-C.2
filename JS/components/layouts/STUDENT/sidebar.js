// Завантаження сайдбара
async function loadSidebar() {
    try {
        const sidebarContainer = document.getElementById('sidebar');
        if (!sidebarContainer) return;
        
        const response = await fetch('../../COMPONENTS/STUDENT/sidebar.html');
        if (response.ok) {
            const sidebarHTML = await response.text();
            sidebarContainer.innerHTML = sidebarHTML;
            
            // Після завантаження активуємо поточну сторінку
            activateCurrentPage();
        }
    } catch (error) {
        console.error('Помилка завантаження сайдбара:', error);
    }
}

// Активуємо поточну сторінку в сайдбарі
function activateCurrentPage() {
    const path = window.location.pathname;
    const page = path.split('/').pop().replace('.html', '');
    
    const pageMap = {
        'dashboard': 'dashboard',
        'schedule': 'schedule', 
        'news': 'news',
        'group': 'group', // Додаємо групу
        'profile': 'profile',
        'info': 'info',
        'settings': 'settings'
    };
    
    const currentPage = pageMap[page] || 'dashboard';
    
    const menuItems = document.querySelectorAll('.menu-item');
    menuItems.forEach(item => {
        item.classList.remove('active');
    });
    
    const activeItem = document.querySelector(`.menu-item[href*="${currentPage}"]`);
    if (activeItem) {
        activeItem.classList.add('active');
    }
}

// Експортуємо функції
if (typeof window !== 'undefined') {
    window.loadSidebar = loadSidebar;
    window.activateCurrentPage = activateCurrentPage;
}

// Автоматичне завантаження при DOMContentLoaded
document.addEventListener('DOMContentLoaded', loadSidebar);