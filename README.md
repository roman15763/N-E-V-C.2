/project
│
├── index.html                          # Головна сторінка входу
│
├── PAGES/
│   ├── ADMIN/
│   │   ├── dashboard.html              # Головна адміна
│   │   ├── profile.html                # Профіль адміна
│   │   ├── groups.html                 # Додавання/редагування груп
│   │   ├── students.html               # Додавання студентів до груп
│   │   ├── schedule.html               # Зміна розкладу
│   │   ├── replacements.html           # Виставлення замін
│   │   └── teachers.html               # Додавання/редагування викладачів
│   │
│   ├── STUDENT/
│   │   ├── dashboard.html              # Головна студента
│   │   ├── profile.html                # Профіль студента
│   │   ├── schedule.html               # Перегляд розкладу
│   │   ├── news.html                   # Новини / оголошення
│   │   ├── info.html                   # Інформація про коледж / курс
│   │   └── settings.html               # Налаштування студента
│   │
│   └── TEACHER/
│       ├── dashboard.html              # Головна викладача
│       ├── profile.html                # Профіль викладача
│       ├── schedule.html               # Перегляд розкладу
│       ├── news.html                   # Новини / оголошення
│       ├── info.html                   # Інформація про коледж / курс
│       └── settings.html               # Налаштування викладача
│
├── COMPONENTS/
│   ├── header.html                      # Хедер
│   ├── sidebar.html                     # Бокове меню
│   └── footer.html                      # Футер



/CSS/
│
├── main.css                        # Загальні глобальні стилі для всього порталу
├── reset.css                       # Скидання стилів браузера
│
├── layouts/
│   ├── header.css                   # Стилі хедера
│   ├── sidebar.css                  # Стилі бокового меню
│   └── footer.css                   # Стилі футера
│
├── components/
│   ├── buttons.css                  # Стилі кнопок
│   ├── cards.css                    # Стилі карток
│   ├── forms.css                    # Стилі форм
│   ├── tables.css                   # Стилі таблиць
│   ├── modals.css                   # Стилі модальних вікон
│   └── notifications.css            # Стилі сповіщень
│
├── pages/
│   ├── auth.css                     # Для login, register, verify
│   │
│   ├── STUDENT/
│   │   ├── student.css              # Загальні стилі студента
│   │   ├── dashboard.css            # Сторінка Dashboard студента
│   │   ├── schedule.css             # Сторінка Розклад студента
│   │   ├── news.css                 # Новини студента
│   │   ├── info.css                 # Інформація студента
│   │   └── settings.css             # Налаштування студента
│   │
│   ├── ADMIN/
│   │   ├── admin.css                # Загальні стилі адміна
│   │   ├── dashboard.css            # Dashboard адміна
│   │   ├── groups.css               # Додавання / редагування груп
│   │   ├── students.css             # Додавання студентів до груп
│   │   ├── schedule.css             # Зміна розкладу
│   │   ├── replacements.css         # Виставлення замін
│   │   └── teachers.css             # Додавання / редагування викладачів
│   │
│   └── TEACHER/
│       ├── teacher.css              # Загальні стилі викладача
│       ├── dashboard.css            # Dashboard викладача
│       ├── schedule.css             # Розклад викладача
│       ├── news.css                 # Новини / оголошення
│       ├── info.css                 # Інформація викладача
│       └── settings.css             # Налаштування викладача
│
└── utils/
    ├── variables.css               # CSS змінні
    ├── utilities.css               # Допоміжні класи
    └── responsive.css              # Адаптивні стилі





/JS/
│
├── main.js                          # Головний JS-файл (ініціалізація)
│
├── config/
│   └── firebase-config.js            # Конфігурація Firebase
│
├── firebase/
│   ├── auth.js                       # Авторизація (login/logout/register)
│   ├── firestore.js                  # Робота з базою даних
│   └── storage.js                    # Робота з файлами (якщо потрібно)
│
├── components/
│   ├── header.js                     # Логіка хедера
│   ├── sidebar.js                    # Логіка бокового меню
│   ├── modal-manager.js              # Керування модалками
│   ├── toast.js                      # Сповіщення
│   └── loader.js                     # Індикатор завантаження
│
├── pages/
│   ├── auth/
│   │   ├── login.js                  # Логіка входу
│   │   ├── register.js               # Логіка реєстрації
│   │   └── verify-email.js           # Підтвердження email
│   │
│   ├── student/
│   │   ├── student.js                # Загальна логіка студента
│   │   ├── dashboard.js              # Dashboard студента
│   │   ├── schedule.js               # Розклад студента
│   │   ├── news.js                   # Новини студента
│   │   ├── info.js                   # Інформація студента
│   │   └── settings.js               # Налаштування студента
│   │
│   ├── admin/
│   │   ├── admin.js                  # Загальна логіка адміна
│   │   ├── dashboard.js              # Dashboard адміна
│   │   ├── groups.js                 # Додавання / редагування груп
│   │   ├── students.js               # Додавання студентів до груп
│   │   ├── schedule.js               # Зміна розкладу
│   │   ├── replacements.js           # Виставлення замін
│   │   └── teachers.js               # Додавання / редагування викладачів
│   │
│   └── teacher/
│       ├── teacher.js                # Загальна логіка викладача
│       ├── dashboard.js              # Dashboard викладача
│       ├── schedule.js               # Розклад викладача
│       ├── news.js                   # Новини / оголошення
│       ├── info.js                   # Інформація викладача
│       └── settings.js               # Налаштування викладача
│
├── services/
│   ├── auth-service.js                # Авторизація (login, logout, register, verify)
│   ├── schedule-service.js            # Робота з розкладом
│   ├── replacements-service.js        # Робота з замінами
│   ├── grades-service.js              # Робота з оцінками
│   ├── notifications-service.js       # Сповіщення для всіх користувачів
│   │
│   ├── student/
│   │   ├── student-service.js         # Дані студента (профіль, налаштування)
│   │   ├── student-schedule.js        # Перегляд розкладу студента
│   │   ├── student-news.js            # Новини студента
│   │   └── student-info.js            # Інформація студента
│   │
│   ├── admin/
│   │   ├── admin-service.js           # Загальні дані адміна
│   │   ├── groups-service.js          # Керування групами
│   │   ├── students-service.js        # Керування студентами
│   │   ├── teachers-service.js        # Керування викладачами
│   │   ├── admin-schedule.js          # Редагування розкладу
│   │   └── replacements-admin.js      # Виставлення замін
│   │
│   └── teacher/
│       ├── teacher-service.js         # Загальні дані викладача
│       ├── teacher-schedule.js        # Перегляд розкладу викладача
│       ├── teacher-news.js            # Новини викладача
│       └── teacher-info.js            # Інформація викладача




































/project
│
├── index.html                          # Головна сторінка входу
│
├── PAGES/
│   ├── ADMIN/
│   │   ├── dashboard.html              # Головна адміна
│   │   ├── profile.html                # Профіль адміна
│   │   ├── groups.html                 # Додавання/редагування груп
│   │   ├── students.html               # Додавання студентів до груп
│   │   ├── schedule.html               # Зміна розкладу
│   │   ├── replacements.html           # Виставлення замін
│   │   └── teachers.html               # Додавання/редагування викладачів
│   │
│   ├── STUDENT/
│   │   ├── dashboard.html              # Головна студента
│   │   ├── profile.html                # Профіль студента
│   │   ├── schedule.html               # Перегляд розкладу
│   │   ├── news.html                   # Новини / оголошення
│   │   ├── info.html                   # Інформація про коледж / курс
│   │   └── settings.html               # Налаштування студента
│   │
│   └── TEACHER/
│       ├── dashboard.html              # Головна викладача
│       ├── profile.html                # Профіль викладача
│       ├── schedule.html               # Перегляд розкладу
│       ├── news.html                   # Новини / оголошення
│       ├── info.html                   # Інформація про коледж / курс
│       └── settings.html               # Налаштування викладача
│
├── COMPONENTS/
│   ├── header.html                      # Хедер
│   ├── sidebar.html                     # Бокове меню
│   └── footer.html                      # Футер
│
/CSS/
│
├── main.css                             # Загальні глобальні стилі для всього порталу
├── reset.css                            # Скидання стилів браузера
│
├── layouts/
│   ├── header.css                        # Стилі хедера
│   ├── sidebar.css                       # Стилі бокового меню
│   └── footer.css                        # Стилі футера
│
├── components/
│   ├── buttons.css                       # Стилі кнопок
│   ├── cards.css                         # Стилі карток
│   ├── forms.css                         # Стилі форм
│   ├── tables.css                        # Стилі таблиць
│   ├── modals.css                         # Стилі модальних вікон
│   └── notifications.css                  # Стилі сповіщень
│
├── pages/
│   ├── auth.css                          # Для login, register, verify
│   │
│   ├── STUDENT/
│   │   ├── student.css                   # Загальні стилі студента
│   │   ├── dashboard.css                 # Сторінка Dashboard студента
│   │   ├── schedule.css                  # Сторінка Розклад студента
│   │   ├── news.css                      # Новини студента
│   │   ├── info.css                      # Інформація студента
│   │   └── settings.css                  # Налаштування студента
│   │
│   ├── ADMIN/
│   │   ├── admin.css                     # Загальні стилі адміна
│   │   ├── dashboard.css                 # Dashboard адміна
│   │   ├── groups.css                    # Додавання / редагування груп
│   │   ├── students.css                  # Додавання студентів до груп
│   │   ├── schedule.css                  # Зміна розкладу
│   │   ├── replacements.css              # Виставлення замін
│   │   └── teachers.css                  # Додавання / редагування викладачів
│   │
│   └── TEACHER/
│       ├── teacher.css                   # Загальні стилі викладача
│       ├── dashboard.css                 # Dashboard викладача
│       ├── schedule.css                  # Розклад викладача
│       ├── news.css                      # Новини / оголошення
│       ├── info.css                      # Інформація викладача
│       └── settings.css                  # Налаштування викладача
│
└── utils/
    ├── variables.css                     # CSS змінні
    ├── utilities.css                     # Допоміжні класи
    └── responsive.css                    # Адаптивні стилі

/JS/
│
├── main.js                               # Головний JS-файл (ініціалізація)
│
├── config/
│   └── firebase-config.js                # Конфігурація Firebase
│
├── firebase/
│   ├── auth.js                           # Авторизація (login/logout/register)
│   ├── firestore.js                      # Робота з базою даних
│   └── storage.js                         # Робота з файлами
│
├── components/
│   ├── header.js                          # Логіка хедера
│   ├── sidebar.js                         # Логіка бокового меню
│   ├── modal-manager.js                   # Керування модалками
│   ├── toast.js                           # Сповіщення
│   └── loader.js                          # Індикатор завантаження
│
├── pages/
│   ├── auth/
│   │   ├── login.js                       # Логіка входу
│   │   ├── register.js                    # Логіка реєстрації
│   │   └── verify-email.js                # Підтвердження email
│   │
│   ├── student/
│   │   ├── student.js                     # Загальна логіка студента
│   │   ├── dashboard.js                   # Dashboard студента
│   │   ├── schedule.js                    # Розклад студента
│   │   ├── news.js                        # Новини студента
│   │   ├── info.js                        # Інформація студента
│   │   └── settings.js                    # Налаштування студента
│   │
│   ├── admin/
│   │   ├── admin.js                       # Загальна логіка адміна
│   │   ├── dashboard.js                   # Dashboard адміна
│   │   ├── groups.js                      # Додавання / редагування груп
│   │   ├── students.js                    # Додавання студентів до груп
│   │   ├── schedule.js                    # Зміна розкладу
│   │   ├── replacements.js                # Виставлення замін
│   │   └── teachers.js                    # Додавання / редагування викладачів
│   │
│   └── teacher/
│       ├── teacher.js                     # Загальна логіка викладача
│       ├── dashboard.js                   # Dashboard викладача
│       ├── schedule.js                    # Розклад викладача
│       ├── news.js                        # Новини / оголошення
│       ├── info.js                        # Інформація викладача
│       └── settings.js                    # Налаштування викладача
│
├── services/
│   ├── auth-service.js                    # Авторизація (login, logout, register, verify)
│   ├── schedule-service.js                # Робота з розкладом
│   ├── replacements-service.js            # Робота з замінами
│   ├── grades-service.js                  # Робота з оцінками
│   ├── notifications-service.js           # Сповіщення для всіх користувачів
│   │
│   ├── student/
│   │   ├── student-service.js             # Дані студента (профіль, налаштування)
│   │   ├── student-schedule.js            # Перегляд розкладу студента
│   │   ├── student-news.js                # Новини студента
│   │   └── student-info.js                # Інформація студента
│   │
│   ├── admin/
│   │   ├── admin-service.js               # Загальні дані адміна
│   │   ├── groups-service.js              # Керування групами
│   │   ├── students-service.js            # Керування студентами
│   │   ├── teachers-service.js            # Керування викладачами
│   │   ├── admin-schedule.js              # Редагування розкладу
│   │   └── replacements-admin.js          # Виставлення замін
│   │
│   └── teacher/
│       ├── teacher-service.js             # Загальні дані викладача
│       ├── teacher-schedule.js            # Перегляд розкладу викладача
│       ├── teacher-news.js                # Новини викладача
│       └── teacher-info.js                # Інформація викладача


├── README.md                   # Документація проекту
├── LICENSE                     # Ліцензія проекту































http://127.0.0.1:5500 



role: "student"  // "student"  "teacher", "admin"


vascuk.r@nemk.ukr.education
123456
on98mi8574ZPQjKFxofylR72cRo1


student@nvec.edu.ua
student123
RBFpXR47nAhPVLEMaiUwdHLKaRj1

teacher@nvec.edu.ua
teacher123
7IuxfV2oa7MrRNeuXTTVD1VWzzs2

admin@nvec.edu.ua
admin123
xeNWfczRVWcgut3Xn7V1DakzeLX2



   <!-- 🔥 ВАЖЛИВО: Firebase SDK спочатку -->
    <script src="https://www.gstatic.com/firebasejs/10.7.0/firebase-app-compat.js"></script>
    <script src="https://www.gstatic.com/firebasejs/10.7.0/firebase-auth-compat.js"></script>
    <script src="https://www.gstatic.com/firebasejs/10.7.0/firebase-firestore-compat.js"></script>

    <!-- 🔥 ВАЖЛИВО: Основний файл для адмінських сторінок -->
    <script type="module" src="../../JS/pages/admin/admin.js" defer></script>
    
    <!-- Додаткові скрипти (опціонально) -->
    <script src="../../JS/components/layouts/ADMIN/header.js" defer></script>
    <script src="../../JS/components/layouts/ADMIN/sidebar.js" defer></script>
    <script src="../../JS/components/layouts/ADMIN/footer.js" defer></script>
    <script src="../../JS/pages/admin/dashboard.js" defer></script>





    <!-- 🔥 ВАЖЛИВО: Firebase SDK спочатку -->
    <script src="https://www.gstatic.com/firebasejs/10.7.0/firebase-app-compat.js"></script>
    <script src="https://www.gstatic.com/firebasejs/10.7.0/firebase-auth-compat.js"></script>
    <script src="https://www.gstatic.com/firebasejs/10.7.0/firebase-firestore-compat.js"></script>

    <!-- 🔥 ВАЖЛИВО: Основний файл для сторінок викладача -->
    <script type="module" src="../../JS/pages/teacher/teacher.js" defer></script>
    
    <!-- Додаткові скрипти (опціонально) -->
    <script src="../../JS/components/layouts/TEACHER/header.js" defer></script>
    <script src="../../JS/components/layouts/TEACHER/sidebar.js" defer></script>
    <script src="../../JS/components/layouts/TEACHER/footer.js" defer></script>
    <script src="../../JS/pages/teacher/dashboard.js" defer></script>





   <!-- 🔥 ВАЖЛИВО: Firebase SDK спочатку -->
    <script src="https://www.gstatic.com/firebasejs/10.7.0/firebase-app-compat.js"></script>
    <script src="https://www.gstatic.com/firebasejs/10.7.0/firebase-auth-compat.js"></script>
    <script src="https://www.gstatic.com/firebasejs/10.7.0/firebase-firestore-compat.js"></script>

    <!-- 🔥 ВАЖЛИВО: Основний файл для студентських сторінок -->
    <script type="module" src="../../JS/pages/student/student.js" defer></script>
    
    <!-- Додаткові скрипти (опціонально) -->
    <script src="../../JS/components/layouts/STUDENT/header.js" defer></script>
    <script src="../../JS/components/layouts/STUDENT/sidebar.js" defer></script>
    <script src="../../JS/components/layouts/STUDENT/footer.js" defer></script>
    <script src="../../JS/components/layouts/STUDENT/burger-menu.js" defer></script>
    <script src="../../JS/pages/student/dashboard.js" defer></script>

/project
│
├── index.html                          # Головна сторінка входу
│
├── PAGES/
│   ├── ADMIN/
│   │   ├── dashboard.html              # Головна адміна
│   │   ├── profile.html                # Профіль адміна
│   │   ├── groups.html                 # Додавання/редагування груп
│   │   ├── students.html               # Додавання студентів до груп
│   │   ├── schedule.html               # Зміна розкладу
│   │   ├── replacements.html           # Виставлення замін
│   │   └── teachers.html               # Додавання/редагування викладачів
│   │
│   ├── STUDENT/
│   │   ├── dashboard.html              # Головна студента
│   │   ├── profile.html                # Профіль студента
│   │   ├── schedule.html               # Перегляд розкладу
│   │   ├── news.html                   # Новини / оголошення
│   │   ├── info.html                   # Інформація про коледж / курс
│   │   └── settings.html               # Налаштування студента
│   │
│   └── TEACHER/
│       ├── dashboard.html              # Головна викладача
│       ├── profile.html                # Профіль викладача
│       ├── schedule.html               # Перегляд розкладу
│       ├── news.html                   # Новини / оголошення
│       ├── info.html                   # Інформація про коледж / курс
│       └── settings.html               # Налаштування викладача
│
├── COMPONENTS/
│   ├── STUDENT/
│   │   ├── header.html                  # Хедер студента
│   │   ├── sidebar.html                 # Бокове меню студента
│   │   └── footer.html                  # Футер студента
│   │
│   ├── ADMIN/
│   │   ├── header.html                  # Хедер адміна
│   │   ├── sidebar.html                 # Бокове меню адміна
│   │   └── footer.html                  # Футер адміна
│   │
│   └── TEACHER/
│       ├── header.html                  # Хедер викладача
│       ├── sidebar.html                 # Бокове меню викладача
│       └── footer.html                  # Футер викладача
├── CSS/
│   ├── main.css                          # Загальні глобальні стилі
│   ├── reset.css                         # Скидання стилів браузера
│   │
│   ├── layouts/
│   │   ├── header.css                    # Стилі хедера
│   │   ├── sidebar.css                   # Стилі бокового меню
│   │   └── footer.css                    # Стилі футера
│   │
│   ├── components/
│   │   ├── buttons.css                   # Стилі кнопок
│   │   ├── cards.css                     # Стилі карток
│   │   ├── forms.css                     # Стилі форм
│   │   ├── tables.css                    # Стилі таблиць
│   │   ├── modals.css                    # Стилі модальних вікон
│   │   └── notifications.css             # Стилі сповіщень
│   │
│   ├── pages/
│   │   ├── auth.css                      # Для login, register, verify
│   │
│   │   ├── STUDENT/
│   │   │   ├── student.css               # Загальні стилі студента
│   │   │   ├── dashboard.css             # Сторінка Dashboard студента
│   │   │   ├── schedule.css              # Сторінка Розклад студента
│   │   │   ├── news.css                  # Новини студента
│   │   │   ├── info.css                  # Інформація студента
│   │   │   └── settings.css              # Налаштування студента
│   │   │
│   │   ├── ADMIN/
│   │   │   ├── admin.css                 # Загальні стилі адміна
│   │   │   ├── dashboard.css             # Dashboard адміна
│   │   │   ├── groups.css                # Додавання / редагування груп
│   │   │   ├── students.css              # Додавання студентів до груп
│   │   │   ├── schedule.css              # Зміна розкладу
│   │   │   ├── replacements.css          # Виставлення замін
│   │   │   └── teachers.css              # Додавання / редагування викладачів
│   │   │
│   │   └── TEACHER/
│   │       ├── teacher.css               # Загальні стилі викладача
│   │       ├── dashboard.css             # Dashboard викладача
│   │       ├── schedule.css              # Розклад викладача
│   │       ├── news.css                  # Новини / оголошення
│   │       ├── info.css                  # Інформація викладача
│   │       └── settings.css              # Налаштування викладача
│   │
│   └── utils/
│       ├── variables.css                 # CSS змінні
│       ├── utilities.css                 # Допоміжні класи
│       └── responsive.css                # Адаптивні стилі
│
├── JS/
│   ├── main.js                            # Головний JS-файл (ініціалізація)
│   │
│   ├── config/
│   │   └── firebase-config.js            # Конфігурація Firebase
│   │
│   ├── firebase/
│   │   ├── auth.js                       # Авторизація (login/logout/register)
│   │   ├── firestore.js                  # Робота з базою даних
│   │   └── storage.js                     # Робота з файлами
│   │
│   ├── components/
│   │   ├── header.js                     # Логіка хедера
│   │   ├── sidebar.js                    # Логіка бокового меню
│   │   ├── modal-manager.js              # Керування модалками
│   │   ├── toast.js                      # Сповіщення
│   │   └── loader.js                     # Індикатор завантаження
│   │
│   ├── pages/
│   │   ├── auth/
│   │   │   ├── login.js                  # Логіка входу
│   │   │   ├── register.js               # Логіка реєстрації
│   │   │   └── verify-email.js           # Підтвердження email
│   │   │
│   │   ├── student/
│   │   │   ├── student.js                # Загальна логіка студента
│   │   │   ├── dashboard.js              # Dashboard студента
│   │   │   ├── schedule.js               # Розклад студента
│   │   │   ├── news.js                   # Новини студента
│   │   │   ├── info.js                   # Інформація студента
│   │   │   └── settings.js               # Налаштування студента
│   │   │
│   │   ├── admin/
│   │   │   ├── admin.js                  # Загальна логіка адміна
│   │   │   ├── dashboard.js              # Dashboard адміна
│   │   │   ├── groups.js                 # Додавання / редагування груп
│   │   │   ├── students.js               # Додавання студентів до груп
│   │   │   ├── schedule.js               # Зміна розкладу
│   │   │   ├── replacements.js           # Виставлення замін
│   │   │   └── teachers.js               # Додавання / редагування викладачів
│   │   │
│   │   └── teacher/
│   │       ├── teacher.js                # Загальна логіка викладача
│   │       ├── dashboard.js              # Dashboard викладача
│   │       ├── schedule.js               # Розклад викладача
│   │       ├── news.js                   # Новини викладача
│   │       ├── info.js                   # Інформація викладача
│   │       └── settings.js               # Налаштування викладача
│
├── services/
│   ├── auth-service.js                    # Авторизація (login, logout, register, verify)
│   ├── schedule-service.js                # Робота з розкладом
│   ├── replacements-service.js            # Робота з замінами
│   ├── grades-service.js                  # Робота з оцінками
│   ├── notifications-service.js           # Сповіщення для всіх користувачів
│   │
│   ├── student/
│   │   ├── student-service.js             # Дані студента (профіль, налаштування)
│   │   ├── student-schedule.js            # Перегляд розкладу студента
│   │   ├── student-news.js                # Новини студента
│   │   └── student-info.js                # Інформація студента
│   │
│   ├── admin/
│   │   ├── admin-service.js               # Загальні дані адміна
│   │   ├── groups-service.js              # Керування групами
│   │   ├── students-service.js            # Керування студентами
│   │   ├── teachers-service.js            # Керування викладачами
│   │   ├── admin-schedule.js              # Редагування розкладу
│   │   └── replacements-admin.js          # Виставлення замін
│   │
│   └── teacher/
│       ├── teacher-service.js             # Загальні дані викладача
│       ├── teacher-schedule.js            # Перегляд розкладу викладача
│       ├── teacher-news.js                # Новини викладача
│       └── teacher-info.js                # Інформація викладача
│
└──
    README.md                   # Документація проекту
    LICENSE                     # Ліцензія проекту



 <script type="module" src="../../JS/pages/student/student.js" defer></script>
    <script src="../../JS/components/layouts/STUDENT/header.js" defer></script>
    <script src="../../JS/components/layouts/STUDENT/sidebar.js" defer></script>
    <script src="../../JS/components/layouts/STUDENT/footer.js" defer></script>
    <script src="../../JS/components/layouts/STUDENT/burger-menu.js" defer></script>
    <script src="../../JS/pages/student/dashboard.js" defer></script>