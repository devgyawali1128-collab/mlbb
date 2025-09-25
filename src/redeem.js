import { db, auth } from './firebase.js';
import { doc, getDoc, updateDoc, arrayUnion } from "https://www.gstatic.com/firebasejs/11.14.0/firebase-firestore.js";

export function renderRedeem() {
    const redeemSection = document.getElementById('redeem-section');
    redeemSection.innerHTML = `
        <h3>Redeem Diamonds</h3>
        <p>Enter your MLBB ID & Server ID to redeem your diamonds:</p>
        <input type="text" id="mlbbId" placeholder="MLBB ID">
        <input type="text" id="serverId" placeholder="Server ID">
        <button id="redeem-btn">Redeem</button>
    `;

    document.getElementById('redeem-btn').onclick = async () => {
        const user = auth.currentUser;
        if (!user) return alert('Please login first');

        const mlbbId = document.getElementById('mlbbId').value;
        const serverId = document.getElementById('serverId').value;

        if (!mlbbId || !serverId) return alert('Please enter both fields');

        const userRef = doc(db, 'users', user.uid);
        const userSnap = await getDoc(userRef);

        if (!userSnap.exists() || (userSnap.data().points || 0) < 50) {
            return alert('You need at least 50 points to redeem');
        }

        await updateDoc(userRef, {
            points: userSnap.data().points - 50,
            redeemRequests: arrayUnion({
                mlbbId,
                serverId,
                timestamp: new Date(),
                status: 'pending'
            })
        });

        alert('Redeem request sent! Admin will deliver diamonds within 24 hours.');
    };
}
