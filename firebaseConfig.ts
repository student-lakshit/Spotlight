import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
    apiKey: "AIzaSyC5Ee_695ZPflm7MdeaLDcB97ixZZ1s69E",
    authDomain: "spotlight-a8536.firebaseapp.com",
    projectId: "spotlight-a8536",
    storageBucket: "spotlight-a8536.firebasestorage.app",
    messagingSenderId: "122698206126",
    appId: "1:122698206126:web:d4e4203bbf07ec4321163f",
    measurementId: "G-400FQ29V3L"
};


const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);