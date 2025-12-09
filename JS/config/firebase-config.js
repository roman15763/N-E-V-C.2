// Firebase конфігурація
const firebaseConfig = {
    apiKey: "AIzaSyBpk7IlMYSCLnIiQLul-UENcCiYbIqGdfY",
    authDomain: "nevc-s-nevc.firebaseapp.com",
    projectId: "nevc-s-nevc",
    storageBucket: "nevc-s-nevc.firebasestorage.app",
    messagingSenderId: "912252280398",
    appId: "1:912252280398:web:b674b8b1f03b2751366d1f",
    measurementId: "G-KD77V0K3RT"
};

// Ініціалізація Firebase
firebase.initializeApp(firebaseConfig);

// Експортуємо сервіси
const auth = firebase.auth();
const db = firebase.firestore();

export { auth, db };