import { initFirebase } from './firebase.js';
import { setupAuthUI } from './auth.js';
import { renderTasks } from './tasks.js';
import { renderRedeem } from './redeem.js';

// 1️⃣ Initialize Firebase
initFirebase();

// 2️⃣ Setup Authentication (Login / Logout)
setupAuthUI();

// 3️⃣ Render Tasks Section
renderTasks();

// 4️⃣ Render Redeem Section
renderRedeem();
