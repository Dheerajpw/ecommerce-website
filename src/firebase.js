
import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCpD2QiwvOprSugUokk8HnhtuMp2NMnSP8",
  authDomain: "ecommerce-website-5a1d5.firebaseapp.com",
  databaseURL: "https://ecommerce-website-5a1d5-default-rtdb.firebaseio.com",
  projectId: "ecommerce-website-5a1d5",
  storageBucket: "ecommerce-website-5a1d5.firebasestorage.app",
  messagingSenderId: "967934882344",
  appId: "1:967934882344:web:56e4dd06a0199316eebb1d",
};

const app = initializeApp(firebaseConfig);

export const database = getDatabase(app);
export const databaseURL = firebaseConfig.databaseURL;

export const auth = getAuth(app);
export const apiKey = firebaseConfig.apiKey;