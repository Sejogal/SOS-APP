// firebaseConfig.js

import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
    apiKey: "AIzaSyARWAfc2L7yTVy6k852qux4mEDsJZh_G8U",
    authDomain: "sistema-oculto-de-socorr-15ad0.firebaseapp.com",
    projectId: "sistema-oculto-de-socorr-15ad0",
    storageBucket: "sistema-oculto-de-socorr-15ad0.firebasestorage.app",
    messagingSenderId: "658031756803",
    appId: "1:658031756803:web:b86a4465fc658d719d3036"
};


const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);
