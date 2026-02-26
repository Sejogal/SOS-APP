// Importar Firebase
import { initializeApp } from "firebase/app";
import { getFirestore, collection, addDoc, Timestamp, onSnapshot } from "firebase/firestore";

// Configuração do seu Firebase (copiar do Firebase Console)
const firebaseConfig = {
  apiKey: "AIzaSyARWAfc2L7yTVy6k852qux4mEDsJZh_G8U",
  authDomain: "sistema-oculto-de-socorr-15ad0.firebaseapp.com",
  projectId: "sistema-oculto-de-socorr-15ad0",
  storageBucket: "sistema-oculto-de-socorr-15ad0.firebasestorage.app",
  messagingSenderId: "658031756803",
  appId: "1:658031756803:web:b86a4465fc658d719d3036"
};

// Inicializa Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// Função para enviar SOS
export const sendSOSFirebase = async (userId, location) => {
  try {
    await addDoc(collection(db, "sosAlerts"), {
      userId,
      location,
      createdAt: Timestamp.now(),
      status: "active",
    });
  } catch (error) {
    console.error("Erro ao enviar SOS:", error);
    throw error;
  }
};

export const listenToSOS = (callback) => {
  return onSnapshot(collection(db, "sosAlerts"), (snapshot) => {
    const alerts = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));

    callback(alerts);
  });
};

export default db;
