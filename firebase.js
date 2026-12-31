 import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyB9rHJmexaE3MQBAL8Hv4l3A9_m5Jpchko",
  authDomain: "all-friend-9893c.firebaseapp.com",
  projectId: "all-friend-9893c",
  storageBucket: "all-friend-9893c.firebasestorage.app",
  messagingSenderId: "1014695086423",
  appId: "1:1014695086423:web:31d32c636d9bb06d1f1b12"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
