(function () {
  const config = {
    apiKey: "AIzaSyC77sPNpLHd_x6kSNfWul6n3cK628yFR24",
    authDomain: "al-prince-food.firebaseapp.com",
    projectId: "al-prince-food",
    storageBucket: "al-prince-food.firebasestorage.app",
    messagingSenderId: "603504917575",
    appId: "1:603504917575:web:c9b422ee46733da2c60562",
    measurementId: "G-VZC4QDNLBC"
  };

  window.firebaseReady = false;

  if (typeof firebase !== "undefined") {
    try {
      if (!firebase.apps.length) {
        firebase.initializeApp(config);
      }

      window.firebaseReady = true;
    } catch (e) {
      console.error("Firebase initialization failed:", e);
    }
  }

  if (!window.firebaseReady) {
    console.error("Firebase SDK is not available.");
    return;
  }

  window.auth = firebase.auth();
  window.db = firebase.firestore();

  // Supports paths with multiple segments:
  // collection(db, "orders", orderId, "messages")
  window.collection = (d, ...segments) =>
    d.collection(segments.join("/"));

  // Supports:
  // doc(db, "users", userId)
  // doc(db, "orders", orderId)
  window.doc = (d, ...segments) =>
    d.doc(segments.join("/"));

  window.addDoc = (r, data) =>
    r.add(data);

  window.updateDoc = (r, data) =>
    r.update(data);

  window.setDoc = (r, data, options = { merge: true }) =>
    r.set(data, options);

  window.getDoc = r =>
    r.get();

  window.onSnapshot = (r, cb, err) =>
    r.onSnapshot(cb, err);

  window.query = (r, ...constraints) =>
    constraints.reduce((q, c) => c(q), r);

  window.where = (field, op, value) =>
    q => q.where(field, op, value);

  window.orderBy = (field, direction) =>
    q => q.orderBy(field, direction);

  window.serverTimestamp = () =>
    firebase.firestore.FieldValue.serverTimestamp();

  window.createUserWithEmailAndPassword =
    (email, password) =>
      window.auth.createUserWithEmailAndPassword(
        email,
        password
      );

  window.signInWithEmailAndPassword =
    (email, password) =>
      window.auth.signInWithEmailAndPassword(
        email,
        password
      );

  window.signInAnonymously = () =>
    window.auth.signInAnonymously();

  window.signOut = () =>
    window.auth.signOut();

  window.onAuthStateChanged = callback =>
    window.auth.onAuthStateChanged(callback);

  console.log("Firebase connected successfully.");
})();
