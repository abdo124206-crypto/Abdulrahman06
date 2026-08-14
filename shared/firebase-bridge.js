(function () {
  const config = {
    apiKey: "AIzaSyC77sPNpLHd_X6kSNfWu6n3ck628yFR24",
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

  if (window.firebaseReady) {
    window.auth = firebase.auth();
    window.db = firebase.firestore();

    window.collection = (d, n) => d.collection(n);
    window.doc = (d, id) => d.doc(id);

    window.addDoc = (r, data) => r.add(data);
    window.updateDoc = (r, data) => r.update(data);

    window.setDoc = (r, data) =>
      r.set(data, { merge: true });

    window.getDoc = r => r.get();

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
        auth.createUserWithEmailAndPassword(email, password);

    window.signInWithEmailAndPassword =
      (email, password) =>
        auth.signInWithEmailAndPassword(email, password);

    /*
     * Customer Guest Session
     *
     * 1) Try Anonymous Authentication.
     * 2) If Anonymous fails, automatically create a hidden Guest account.
     * 3) Customer never sees a login screen.
     */
    window.signInAnonymously = async function () {
      try {
        const credential = await auth.signInAnonymously();

        console.log("Customer session: Anonymous");

        return credential;
      } catch (anonymousError) {
        console.warn(
          "Anonymous authentication failed. Trying Guest account...",
          anonymousError
        );

        try {
          const id =
            Date.now().toString(36) +
            Math.random().toString(36).substring(2, 10);

          const email = `guest_${id}@al-prince-food.com`;
          const password = `Guest_${id}_2026!`;

          const credential =
            await auth.createUserWithEmailAndPassword(
              email,
              password
            );

          console.log("Customer session: Guest account");

          return credential;
        } catch (guestError) {
          console.error(
            "Guest authentication failed:",
            guestError
          );

          /*
           * Return the original Anonymous error because
           * customer/script.js already knows how to display
           * Firebase authentication errors.
           */
          throw anonymousError;
        }
      }
    };

    window.signOut = () => auth.signOut();

    window.onAuthStateChanged =
      cb => auth.onAuthStateChanged(cb);

  } else {

    /*
     * Local preview fallback
     */

    window.auth = {
      currentUser: null,

      onAuthStateChanged(cb) {
        setTimeout(() => cb(null), 0);
        return () => {};
      },

      signOut: async () => {},

      signInWithEmailAndPassword: async () => {
        throw new Error(
          "Firebase غير متاح في المعاينة المحلية"
        );
      },

      createUserWithEmailAndPassword: async () => {
        throw new Error(
          "Firebase غير متاح في المعاينة المحلية"
        );
      }
    };

    window.db = {
      collection() {
        return {
          add: async () => {
            throw new Error(
              "Firebase غير متاح في المعاينة المحلية"
            );
          }
        };
      },

      doc() {
        return {};
      }
    };

    window.collection = (d, n) =>
      d.collection(n);

    window.doc = (d, id) =>
      d.doc(id);

    window.addDoc = async () => {
      throw new Error(
        "Firebase غير متاح في المعاينة المحلية"
      );
    };

    window.updateDoc = async () => {};

    window.setDoc = async () => {};

    window.getDoc = async () => ({
      exists: false,
      data: () => ({})
    });

    window.onSnapshot = () => () => {};

    window.query = r => r;

    window.where = () => q => q;

    window.orderBy = () => q => q;

    window.serverTimestamp = () =>
      new Date();

    window.createUserWithEmailAndPassword =
      window.auth.createUserWithEmailAndPassword;

    window.signInWithEmailAndPassword =
      window.auth.signInWithEmailAndPassword;

    window.signInAnonymously = async () => {
      throw new Error(
        "Firebase غير متاح في المعاينة المحلية"
      );
    };

    window.signOut = () =>
      window.auth.signOut();

    window.onAuthStateChanged =
      cb => window.auth.onAuthStateChanged(cb);
  }

})();
