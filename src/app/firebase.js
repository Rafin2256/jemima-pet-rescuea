import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";

//  actual Firebase keys
const firebaseConfig = {
  apiKey: "AIzaSyCXN1OckCDfNmVmWVSFgh-XD6L2jEegq5Q",
  authDomain: "voucherapp-3c3ca.firebaseapp.com",
  projectId: "voucherapp-3c3ca",
  storageBucket: "voucherapp-3c3ca.firebasestorage.app",
  messagingSenderId: "916004288246",
  appId: "1:916004288246:web:dad5ed278a10131cdf9ed7"
};

// Initialize Firebase (prevents errors if initialized twice)
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);

export { auth };