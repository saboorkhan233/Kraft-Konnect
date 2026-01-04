
const admin = require("firebase-admin");
const serviceAccount = require("../../firebase/serviceAccountKey.json");

admin.initializeApp({
    credential: admin.credential.cert(serviceAccount)
});

const db = admin.firestore();

async function checkProducts() {
    console.log("Checking products...");
    const snapshot = await db.collection("products").get();

    if (snapshot.empty) {
        console.log("No products found.");
        return;
    }

    snapshot.forEach(doc => {
        const data = doc.data();
        console.log(`Product ID: ${doc.id}`);
        console.log(`  Name: ${data.name || data.title}`);
        console.log(`  Artist ID: ${data.artistId}`);
        console.log(`  Created At: ${data.createdAt ? data.createdAt.toDate() : 'N/A'}`);
        console.log("---");
    });
}

checkProducts();
