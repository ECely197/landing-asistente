// lib/firebase.js
import { initializeApp, getApps } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

const asistenteConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY || 'AIzaSyD45otdqMbg3Y6TNtcR82x1u427R-lnVaI',
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN || 'asistente-5aefd.firebaseapp.com',
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || 'asistente-5aefd',
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET || 'asistente-5aefd.firebasestorage.app',
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || '1078803090310',
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID || '1:1078803090310:web:bda83b543efcb27d493a07',
  measurementId: 'G-3WG9QTMWEK',
};

const financeConfig = {
  apiKey: process.env.NEXT_PUBLIC_FINANCE_FIREBASE_API_KEY || 'AIzaSyBQ8K3dP5_j749SovnebOn-MGh9NBpGtxM',
  authDomain: process.env.NEXT_PUBLIC_FINANCE_FIREBASE_AUTH_DOMAIN || 'finance-app-83c48.firebaseapp.com',
  projectId: process.env.NEXT_PUBLIC_FINANCE_FIREBASE_PROJECT_ID || 'finance-app-83c48',
  storageBucket: process.env.NEXT_PUBLIC_FINANCE_FIREBASE_STORAGE_BUCKET || 'finance-app-83c48.firebasestorage.app',
  messagingSenderId: process.env.NEXT_PUBLIC_FINANCE_FIREBASE_MESSAGING_SENDER_ID || '1003793119267',
  appId: process.env.NEXT_PUBLIC_FINANCE_FIREBASE_APP_ID || '1:1003793119267:web:b28b7c167a1a3a64dbd996',
  measurementId: 'G-EHEP9F4YJ8',
};

// Inicialización dual segura para Next.js (Fast Refresh)
export const asistenteApp =
  getApps().find((a) => a.name === '[DEFAULT]') || initializeApp(asistenteConfig);

export const financeApp =
  getApps().find((a) => a.name === 'finance-app') || initializeApp(financeConfig, 'finance-app');

export const dbAsistente = getFirestore(asistenteApp);
export const dbFinance = getFirestore(financeApp);
export const authAsistente = getAuth(asistenteApp);
export const authFinance = getAuth(financeApp);

// Alias retrocompatibles con el resto del proyecto
export const app = asistenteApp;
export const db = dbAsistente;
export const auth = authAsistente;
