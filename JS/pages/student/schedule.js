// Скрипт для сторінки розкладу
document.addEventListener('DOMContentLoaded', async function() {
    await loadSchedule();
});

async function loadSchedule() {
    try {
        // Отримуємо користувача
        const userStr = localStorage.getItem('user');
        if (!userStr) {
            window.location.href = '../../index.html';
            return;
        }
        
        const user = JSON.parse(userStr);
        
        // Показуємо групу
        const groupDisplay = document.getElementById('group-display');
        if (groupDisplay && user.group) {
            groupDisplay.textContent = `Група: ${user.group}`;
        }
        
        // Завантажуємо розклад
        const schedule = await getGroupSchedule(user.group || '1-КТ-24');
        
        if (schedule) {
            displaySimpleSchedule(schedule);
        } else {
            showNoSchedule();
        }
        
    } catch (error) {
        console.error('Помилка завантаження розкладу:', error);
        showError();
    }
}

async function getGroupSchedule(groupName) {
    try {
        const db = firebase.firestore();
        const scheduleDoc = await db.collection('rozklad').doc(groupName).get();
        
        if (scheduleDoc.exists) {
            return scheduleDoc.data().days;
        }
        return null;
    } catch (error) {
        console.error('Помилка отримання розкладу:', error);
        return null;
    }
}

function displaySimpleSchedule(schedule) {
    const container = document.getElementById('schedule-container');
    
    const days = [
        { id: 'monday', name: 'Понеділок' },
        { id: 'tuesday', name: 'Вівторок' },
        { id: 'wednesday', name: 'Середа' },
        { id: 'thursday', name: 'Четвер' },
        { id: 'friday', name: 'П\'ятниця' },
        { id: 'saturday', name: 'субота' },
        { id: 'sunday', name: 'неділя' }
    ];
    
    let html = '';
    
    days.forEach(day => {
        const lessons = schedule[day.id];
        if (!lessons || lessons.length === 0) return;
        
        html += `
            <div class="day-card">
                <div class="day-title">${day.name}</div>
                <div class="lessons-list">
        `;
        
        // Показуємо всі 5 пар
        for (let i = 0; i < 5; i++) {
            const lesson = lessons[i];
            
            if (lesson && lesson.subject && lesson.subject.trim() !== '') {
                html += `
                    <div class="lesson-card">
                        <div class="lesson-time">${lesson.time || 'Не вказано'}</div>
                        <div class="lesson-subject">${lesson.subject}</div>
                        <div class="lesson-teacher">${lesson.teacher || 'Викладач не вказаний'}</div>
                        <div class="lesson-room">${lesson.room || 'Аудиторія не вказана'}</div>
                    </div>
                `;
            } else {
                // Порожня пара
                html += `
                    <div class="empty-lesson">
                        <div class="lesson-time">Пара ${i + 1}</div>
                        <div>Немає пари</div>
                    </div>
                `;
            }
        }
        
        html += `
                </div>
            </div>
        `;
    });
    
    container.innerHTML = html || '<div class="no-schedule">Розклад відсутній</div>';
}

function showNoSchedule() {
    document.getElementById('schedule-container').innerHTML = `
        <div class="no-schedule">
            <h3>📅 Розклад не знайдено</h3>
            <p>Для вашої групи ще не додано розклад</p>
        </div>
    `;
}

function showError() {
    document.getElementById('schedule-container').innerHTML = `
        <div class="error-schedule">
            <h3>❌ Помилка</h3>
            <p>Не вдалося завантажити розклад</p>
        </div>
    `;
}