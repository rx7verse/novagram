const admin = require('firebase-admin');
admin.initializeApp({
  credential: admin.credential.cert(
    JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT)
  )
});
const db = admin.firestore();
(async () => {
  const snap = await db.collection('scheduledPosts').get();
  for (const doc of snap.docs) {
    const s = doc.data();
    if (!s.draft && s.publishAt && s.publishAt <= Date.now()) {
      await db.collection('posts').add({
        image: s.image, caption: s.caption,
        username: s.username, uid: s.uid,
        likes: [], time: Date.now()
      });
      await doc.ref.delete();
      console.log('Post lag gayi:', s.caption);
    }
  }
  console.log('Ho gaya');
})();
