// Завантаження футера
async function loadFooter() {
    try {
        const footerContainer = document.getElementById('footer');
        if (!footerContainer) return;
        
        const response = await fetch('../../COMPONENTS/STUDENT/footer.html');
        if (response.ok) {
            const footerHTML = await response.text();
            footerContainer.innerHTML = footerHTML;
        }
    } catch (error) {
        console.error('Помилка завантаження футера:', error);
    }
}

// Експортуємо функцію
if (typeof window !== 'undefined') {
    window.loadFooter = loadFooter;
}

// Автоматичне завантаження при DOMContentLoaded
document.addEventListener('DOMContentLoaded', loadFooter);