// Скрипт для сторінки профілю студента
document.addEventListener('DOMContentLoaded', async function() {
    await loadProfileData();
});

async function loadProfileData() {
    try {
        // Отримуємо користувача з localStorage
        const userStr = localStorage.getItem('user');
        
        if (!userStr) {
            console.log('Користувача не знайдено');
            window.location.href = '../../index.html';
            return;
        }
        
        const user = JSON.parse(userStr);
        
        // Оновлюємо основну інформацію
        updateBasicInfo(user);
        
        // Отримуємо повну інформацію з Firestore
        if (typeof firebase !== 'undefined' && firebase.apps.length > 0) {
            await loadFullUserInfo(user.uid);
        }
        
    } catch (error) {
        console.error('Помилка завантаження профілю:', error);
    }
}

function updateBasicInfo(user) {
    // Оновлюємо основні поля
    document.getElementById('profile-name').textContent = user.fullName || user.email.split('@')[0];
    document.getElementById('profile-role').textContent = user.group ? `Студент | ${user.group}` : 'Студент';
    document.getElementById('info-fullname').textContent = user.fullName || 'Не вказано';
    document.getElementById('info-email').textContent = user.email;
    document.getElementById('info-group').textContent = user.group || 'Не вказано';
    
    // Генеруємо аватар з ініціалів
    updateAvatar(user.fullName || user.email);
}

function updateAvatar(fullName) {
    const avatarElement = document.getElementById('profile-avatar');
    if (!avatarElement) return;
    
    if (fullName) {
        // Генеруємо ініціали
        const parts = fullName.split(' ');
        let initials = '👨‍🎓';
        
        if (parts.length >= 2) {
            initials = (parts[0][0] + parts[1][0]).toUpperCase();
        } else if (parts.length === 1) {
            initials = parts[0][0].toUpperCase();
        }
        
        // Створюємо кольоровий аватар
        avatarElement.textContent = initials;
        avatarElement.style.fontSize = '40px';
        avatarElement.style.fontWeight = '600';
        avatarElement.style.color = 'white';
        
        // Генеруємо колір на основі імені
        const colors = [
            '#667eea', '#764ba2', '#f56565', '#ed8936', '#ecc94b',
            '#48bb78', '#38b2ac', '#4299e1', '#9f7aea', '#ed64a6'
        ];
        
        const nameHash = fullName.split('').reduce((acc, char) => {
            return char.charCodeAt(0) + ((acc << 5) - acc);
        }, 0);
        
        const colorIndex = Math.abs(nameHash) % colors.length;
        avatarElement.style.background = colors[colorIndex];
    }
}

async function loadFullUserInfo(userId) {
    try {
        const db = firebase.firestore();
        const userDoc = await db.collection('users').doc(userId).get();
        
        if (userDoc.exists) {
            const userData = userDoc.data();
            
            // Оновлюємо додаткову інформацію
            if (userData.phone) {
                document.getElementById('info-phone').textContent = userData.phone;
            }
        }
        
    } catch (error) {
        console.error('Помилка завантаження додаткової інформації:', error);
    }
}