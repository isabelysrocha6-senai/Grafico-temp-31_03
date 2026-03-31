// firebaseConfig.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/9.1.3/firebase-app.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/9.1.3/firebase-database.js";

// Configuração do Firebase
  const firebaseConfig = {
  apiKey: "AIzaSyDMSrGjrpbaUG4fy4lHyflIIjNlGqUcg9c",
  authDomain: "grafico-6b8f0.firebaseapp.com",
  projectId: "grafico-6b8f0",
  storageBucket: "grafico-6b8f0.firebasestorage.app",
  messagingSenderId: "1064322207648",
  appId: "1:1064322207648:web:4074d362235155c69a5ec5"
};

// Inicialização do Firebase
const app = initializeApp(firebaseConfig);
const database = getDatabase(app);

// Exporta apenas o banco de dados
export { database };