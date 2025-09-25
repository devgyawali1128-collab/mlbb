import { db, auth } from './firebase.js';
import { doc, getDoc, setDoc, updateDoc, arrayUnion } from "https://www.gstatic.com/firebasejs/11.14.0/firebase-firestore.js";

const TASKS = [
    { id: 'task1', title: 'Watch a short ad', points: 10 },
    { id: 'task2', title: 'Complete a survey', points: 20 },
    { id: 'task3', title: 'Invite a friend', points: 50 },
];

export function renderTasks() {
    const taskSection = document.getElementById('task-section');
    taskSection.innerHTML = `<h3>Available Tasks</h3>`;

    TASKS.forEach(task => {
        const div = document.createElement('div');
        div.className = 'task-item';
        div.innerHTML = `
            <p>${task.title} - <strong>${task.points} Points</strong></p>
            <button id="${task.id}-btn">Complete Task</button>
        `;
        taskSection.appendChild(div);

        document.getElementById(`${task.id}-btn`).onclick = async () => {
            const user = auth.currentUser;
            if (!user) return alert('Please login first');

            const userRef = doc(db, 'users', user.uid);
            const userSnap = await getDoc(userRef);

            if (userSnap.exists()) {
                const completed = userSnap.data().completedTasks || [];
                if (completed.includes(task.id)) {
                    alert('You already completed this task');
                    return;
                }

                await updateDoc(userRef, {
                    points: (userSnap.data().points || 0) + task.points,
                    completedTasks: arrayUnion(task.id)
                });
                alert(`Task completed! You earned ${task.points} points.`);
            } else {
                await setDoc(userRef, {
                    points: task.points,
                    completedTasks: [task.id]
                });
                alert(`Task completed! You earned ${task.points} points.`);
            }
        };
    });
}
