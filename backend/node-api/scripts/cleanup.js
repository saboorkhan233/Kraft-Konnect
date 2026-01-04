import { db, auth } from "../src/config/firebaseAdmin.js";

async function deleteCollection(collectionPath, batchSize) {
    const collectionRef = db.collection(collectionPath);
    const query = collectionRef.orderBy('__name__').limit(batchSize);

    return new Promise((resolve, reject) => {
        deleteQueryBatch(db, query, resolve).catch(reject);
    });
}

async function deleteQueryBatch(db, query, resolve) {
    const snapshot = await query.get();

    const batchSize = snapshot.size;
    if (batchSize === 0) {
        // When there are no documents left, we are done
        resolve();
        return;
    }

    const batch = db.batch();
    snapshot.docs.forEach((doc) => {
        batch.delete(doc.ref);
    });
    await batch.commit();

    // Recurse on the next process tick, to avoid
    // exploding the stack.
    process.nextTick(() => {
        deleteQueryBatch(db, query, resolve);
    });
}

async function deleteAllAuthUsers(nextPageToken) {
    // List batch of users, 1000 at a time.
    const listUsersResult = await auth.listUsers(1000, nextPageToken);
    const uids = listUsersResult.users.map((userRecord) => userRecord.uid);

    if (uids.length > 0) {
        console.log(`Deleting ${uids.length} users from Auth...`);
        await auth.deleteUsers(uids);
    }

    if (listUsersResult.pageToken) {
        // List next batch of users.
        await deleteAllAuthUsers(listUsersResult.pageToken);
    }
}

async function cleanup() {
    console.log("Starting cleanup...");
    try {
        console.log("Deleting products...");
        await deleteCollection("products", 50);
        console.log("Deleting users (Firestore)...");
        await deleteCollection("users", 50);
        console.log("Deleting artists (Firestore)...");
        await deleteCollection("artists", 50);

        console.log("Deleting Auth Users...");
        await deleteAllAuthUsers();

        console.log("Cleanup complete!");
        process.exit(0);
    } catch (error) {
        console.error("Error cleaning up:", error);
        process.exit(1);
    }
}

cleanup();
