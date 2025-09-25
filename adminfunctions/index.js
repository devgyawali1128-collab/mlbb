const functions = require("firebase-functions");
const admin = require("firebase-admin");

admin.initializeApp();

// ✅ Cloud Function: Delete a user from Firebase Auth + Firestore
exports.adminDeleteUser = functions.https.onCall(async (data, context) => {
  const { uid } = data;

  // 🔐 Only allow your admin account UID
  const adminUIDs = ["GohisrAATObZf5gbv76t3crTzXQ2"];
  if (!context.auth || !adminUIDs.includes(context.auth.uid)) {
    throw new functions.https.HttpsError(
      "permission-denied",
      "Only the admin can perform this action."
    );
  }

  try {
    // 🗑 Delete Firestore user document
    await admin.firestore().collection("users").doc(uid).delete();

    // 🗑 Delete Firebase Auth user
    await admin.auth().deleteUser(uid);

    return { success: true, message: `User ${uid} deleted successfully.` };
  } catch (err) {
    console.error("Error deleting user:", err);
    throw new functions.https.HttpsError("internal", err.message);
  }
});
