// Json/firebase-config.js

// Configuración de Firebase - USA TUS DATOS REALES
const firebaseConfig = {
    apiKey: "AIzaSyC9a1vKaD3Y_MEHva6eMcG0VRX5WOchjhQ",
    authDomain: "proyecto-final-kd.firebaseapp.com",
    projectId: "proyecto-final-kd",
    storageBucket: "proyecto-final-kd.firebasestorage.app",
    messagingSenderId: "737475751116",
    appId: "1:737475751116:web:adbc7cf51092527c636669",
    measurementId: "G-09QSHW2055"
};

// Inicializar Firebase (versión compatible)
try {
    if (!firebase.apps.length) {
        firebase.initializeApp(firebaseConfig);
    }
    console.log('✅ Firebase conectado correctamente al proyecto: proyecto-final-kd');
} catch (error) {
    console.error('❌ Error conectando Firebase:', error);
}

// Exportar la base de datos
const db = firebase.firestore();



