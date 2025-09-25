import { auth, GoogleAuthProvider, signInWithPopup, signOut } from './firebase.js';

export function setupAuthUI() {
    const section = document.getElementById("auth-section");
    section.innerHTML = ""; // Clear before appending

    const loginBtn = document.createElement("button");
    loginBtn.innerText = "Login with Google";
    loginBtn.onclick = async () => {
        const provider = new GoogleAuthProvider();
        try {
            await signInWithPopup(auth, provider);
        } catch (err) {
            console.error("Login failed:", err.message);
            alert("Login failed: " + err.message);
        }
    };

    const logoutBtn = document.createElement("button");
    logoutBtn.innerText = "Logout";
    logoutBtn.classList.add("hidden");
    logoutBtn.onclick = async () => await signOut(auth);

    section.appendChild(loginBtn);
    section.appendChild(logoutBtn);

    auth.onAuthStateChanged((user) => {
        if (user) {
            loginBtn.classList.add("hidden");
            logoutBtn.classList.remove("hidden");
            document.getElementById("task-section").classList.remove("hidden");
            document.getElementById("redeem-section").classList.remove("hidden");
        } else {
            loginBtn.classList.remove("hidden");
            logoutBtn.classList.add("hidden");
            document.getElementById("task-section").classList.add("hidden");
            document.getElementById("redeem-section").classList.add("hidden");
        }
    });
}
