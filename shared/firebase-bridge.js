(function () {
  const config = {
    apiKey: "AIzaSyC77sPNpLHd_X6kSNfWul6n3cK628yFR24",
    authDomain: "al-prince-food.firebaseapp.com",
    projectId: "al-prince-food",
    storageBucket: "al-prince-food.firebasestorage.app",
    messagingSenderId: "603504917575",
    appId: "1:603504917575:web:c9b422ee46733da2c60562",
    measurementId: "G-VZC4QDNLBC"
  };

  if (typeof firebase === "undefined") {
    console.error("Firebase SDK is not available.");
    return;
  }

  try {
    if (!firebase.apps.length) {
      firebase.initializeApp(config);
    }
  } catch (e) {
    console.error("Firebase initialization failed:", e);
  }

  window.firebaseReady = true;

  window.auth = firebase.auth();
  window.db = firebase.firestore();

  /* =========================
     FIRESTORE
  ========================= */

  window.collection = function (db, name) {
    return db.collection(name);
  };

  window.doc = function (db, ...segments) {
    return db.collection(segments[0]).doc(segments[1]);
  };

  window.addDoc = function (ref, data) {
    return ref.add(data);
  };

  window.updateDoc = function (ref, data) {
    return ref.update(data);
  };

  window.setDoc = function (ref, data) {
    return ref.set(data, { merge: true });
  };

  window.getDoc = function (ref) {
    return ref.get();
  };

  window.onSnapshot = function (ref, callback, errorCallback) {
    return ref.onSnapshot(callback, errorCallback);
  };

  window.query = function (ref, ...constraints) {
    return constraints.reduce(
      (q, constraint) => constraint(q),
      ref
    );
  };

  window.where = function (field, operator, value) {
    return function (q) {
      return q.where(field, operator, value);
    };
  };

  window.orderBy = function (field, direction) {
    return function (q) {
      return q.orderBy(field, direction);
    };
  };

  window.serverTimestamp = function () {
    return firebase.firestore.FieldValue.serverTimestamp();
  };

  /* =========================
     AUTH
  ========================= */

  window.createUserWithEmailAndPassword = function (
    authOrEmail,
    emailOrPassword,
    maybePassword
  ) {
    if (
      authOrEmail &&
      typeof authOrEmail.createUserWithEmailAndPassword === "function"
    ) {
      return authOrEmail.createUserWithEmailAndPassword(
        emailOrPassword,
        maybePassword
      );
    }

    return window.auth.createUserWithEmailAndPassword(
      authOrEmail,
      emailOrPassword
    );
  };

  window.signInWithEmailAndPassword = function (
    authOrEmail,
    emailOrPassword,
    maybePassword
  ) {
    if (
      authOrEmail &&
      typeof authOrEmail.signInWithEmailAndPassword === "function"
    ) {
      return authOrEmail.signInWithEmailAndPassword(
        emailOrPassword,
        maybePassword
      );
    }

    return window.auth.signInWithEmailAndPassword(
      authOrEmail,
      emailOrPassword
    );
  };

  window.signInAnonymously = function (authInstance) {
    if (
      authInstance &&
      typeof authInstance.signInAnonymously === "function"
    ) {
      return authInstance.signInAnonymously();
    }

    return window.auth.signInAnonymously();
  };

  window.signOut = function (authInstance) {
    if (
      authInstance &&
      typeof authInstance.signOut === "function"
    ) {
      return authInstance.signOut();
    }

    return window.auth.signOut();
  };

  window.onAuthStateChanged = function (
    authOrCallback,
    maybeCallback
  ) {
    let authInstance;
    let callback;

    if (typeof authOrCallback === "function") {
      authInstance = window.auth;
      callback = authOrCallback;
    } else {
      authInstance = authOrCallback || window.auth;
      callback = maybeCallback;
    }

    if (typeof callback !== "function") {
      console.error(
        "onAuthStateChanged: callback is not a function"
      );
      return function () {};
    }

    return authInstance.onAuthStateChanged(callback);
  };

  console.log("Firebase connected successfully.");
})();
