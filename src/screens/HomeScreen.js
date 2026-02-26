import React, { useEffect, useRef, useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity, Alert } from "react-native";
import * as Location from "expo-location";
import { collection, addDoc, onSnapshot } from "firebase/firestore";
import { signInAnonymously, onAuthStateChanged } from "firebase/auth";
import { db, auth } from "../../firebaseConfig";
import { useNavigation } from "@react-navigation/native";

export default function HomeScreen() {
  const navigation = useNavigation();

  const [location, setLocation] = useState(null);
  const [userReady, setUserReady] = useState(false);

  const userIdRef = useRef(null);
  const notifiedAlertsRef = useRef(new Set());

  const ALERT_RADIUS_METERS = 5000;

  // ==============================
  // LOGIN ANÔNIMO AUTOMÁTICO
  // ==============================
  useEffect(() => {
  let mounted = true;

  const initAuth = async () => {
    try {
      const userCredential = await signInAnonymously(auth);

      if (mounted && userCredential.user) {
        userIdRef.current = userCredential.user.uid;
        setUserReady(true);
        console.log("Login anônimo OK:", userCredential.user.uid);
      }
    } catch (error) {
      console.log("Erro no login anônimo:", error);
    }
  };

  initAuth();

  return () => {
    mounted = false;
  };
}, []);

  // ==============================
  // PEGAR LOCALIZAÇÃO
  // ==============================
  useEffect(() => {
    (async () => {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        Alert.alert("Permissão de localização negada");
        return;
      }

      let loc = await Location.getCurrentPositionAsync({});
      setLocation(loc.coords);
    })();
  }, []);

  // ==============================
  // ESCUTAR SOS
  // ==============================
  useEffect(() => {
    if (!userReady || !location) return;

    const unsubscribe = onSnapshot(collection(db, "sosAlerts"), (snapshot) => {
      snapshot.forEach((docSnap) => {
        const alert = docSnap.data();

        // NÃO alertar o próprio usuário
        if (alert.userId === userIdRef.current) return;

        // Evitar duplicado
        if (notifiedAlertsRef.current.has(docSnap.id)) return;

        const distance = getDistance(
          location.latitude,
          location.longitude,
          alert.latitude,
          alert.longitude
        );

        if (distance <= ALERT_RADIUS_METERS) {
          notifiedAlertsRef.current.add(docSnap.id);

          navigation.navigate("Emergency", {
            alertId: docSnap.id,
            distance: distance,
            latitude: alert.latitude,
            longitude: alert.longitude,
          });
        }
      });
    });

    return () => unsubscribe();
  }, [userReady, location]);

  // ==============================
  // CALCULAR DISTÂNCIA
  // ==============================
  function getDistance(lat1, lon1, lat2, lon2) {
    const R = 6371e3;
    const φ1 = (lat1 * Math.PI) / 180;
    const φ2 = (lat2 * Math.PI) / 180;
    const Δφ = ((lat2 - lat1) * Math.PI) / 180;
    const Δλ = ((lon2 - lon1) * Math.PI) / 180;

    const a =
      Math.sin(Δφ / 2) * Math.sin(Δφ / 2) +
      Math.cos(φ1) *
        Math.cos(φ2) *
        Math.sin(Δλ / 2) *
        Math.sin(Δλ / 2);

    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

    return R * c;
  }

  // ==============================
  // ENVIAR SOS
  // ==============================
  const sendSOS = async () => {
  if (!location) {
    Alert.alert("Localização ainda não disponível");
    return;
  }

  if (!userReady || !userIdRef.current) {
    Alert.alert("Autenticando usuário... Aguarde.");
    return;
  }

  try {
    await addDoc(collection(db, "sosAlerts"), {
      userId: userIdRef.current,
      latitude: location.latitude,
      longitude: location.longitude,
      createdAt: new Date(),
    });

    Alert.alert("SOS enviado com sucesso!");
  } catch (error) {
    console.log("Erro ao enviar SOS:", error);
    Alert.alert("Erro ao enviar SOS");
  }
};

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Sistema SOS</Text>

      <TouchableOpacity style={styles.sosButton} onPress={sendSOS}>
        <Text style={styles.sosText}>ENVIAR SOS</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#111",
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    color: "white",
    fontSize: 26,
    marginBottom: 40,
  },
  sosButton: {
    backgroundColor: "red",
    width: 200,
    height: 200,
    borderRadius: 100,
    justifyContent: "center",
    alignItems: "center",
    elevation: 10,
  },
  sosText: {
    color: "white",
    fontSize: 20,
    fontWeight: "bold",
  },
});