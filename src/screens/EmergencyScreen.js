import React, { useEffect } from "react";
import { View, Text, StyleSheet, TouchableOpacity, Vibration } from "react-native";
import { Audio } from "expo-av";

export default function EmergencyScreen({ navigation, route }) {

  const { distance } = route.params;

  useEffect(() => {
    let sound;

    const playAlert = async () => {
      Vibration.vibrate([500, 500, 500], true); // vibração contínua

      const { sound: alertSound } = await Audio.Sound.createAsync(
        require("../assets/alert.mp3")
      );

      sound = alertSound;
      await sound.playAsync();
    };

    playAlert();

    return () => {
      Vibration.cancel();
      if (sound) sound.unloadAsync();
    };
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🚨 EMERGÊNCIA PRÓXIMA</Text>
      <Text style={styles.subtitle}>
        Pessoa solicitando ajuda a {Math.round(distance)} metros
      </Text>

      <TouchableOpacity
        style={styles.buttonHelp}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.buttonText}>CONFIRMAR AJUDA</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.buttonClose}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.buttonText}>FECHAR</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#8B0000",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  title: {
    fontSize: 28,
    color: "#fff",
    fontWeight: "bold",
    marginBottom: 20,
  },
  subtitle: {
    fontSize: 18,
    color: "#fff",
    marginBottom: 40,
    textAlign: "center",
  },
  buttonHelp: {
    backgroundColor: "#00C851",
    padding: 15,
    borderRadius: 10,
    marginBottom: 20,
    width: "80%",
    alignItems: "center",
  },
  buttonClose: {
    backgroundColor: "#ff4444",
    padding: 15,
    borderRadius: 10,
    width: "80%",
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
  },
});
