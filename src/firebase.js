// Import the functions you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.14.0/firebase-app.js";
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut } from "https://www.gstatic.com/firebasejs/11.14.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/11.14.0/firebase-firestore.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/11.14.0/firebase-analytics.js";

let auth, db, analytics;

export function initFirebase() {
    const firebaseConfig = {
        apiKey: "AIzaSyDKyHtNB4g30q1LQ5jGjuAIjTNd-g2ZJ4M",
        authDomain: "mlbbfreedia-f985e.firebaseapp.com",
        projectId: "mlbbfreedia-f985e",
        storageBucket: "mlbbfreedia-f985e.firebasestorage.app",
        messagingSenderId: "160135284141",
        appId: "1:160135284141:web:a1d53f58e2b7f44b4b4d24",
        measurementId: "G-M1SGJ6QWCD"
    };

    const app = initializeApp(firebaseConfig);
    auth = getAuth(app);
    db = getFirestore(app);
    analytics = getAnalytics(app);
}

export { auth, db, GoogleAuthProvider, signInWithPopup, signOut };
