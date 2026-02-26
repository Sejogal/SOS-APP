import React, { useState } from "react";
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ActivityIndicator,
} from "react-native";

export default function SosButton({ onPress }) {
  const [loading, setLoading] = useState(false);

  const handlePress = async () => {
    setLoading(true);

    if (onPress) {
      await onPress();
    }

    setLoading(false);
  };

  return (
    <TouchableOpacity
      style={[styles.button, loading && styles.disabled]}
      onPress={handlePress}
      disabled={loading}
    >
      {loading ? (
        <ActivityIndicator size="large" color="#fff" />
      ) : (
        <Text style={styles.text}>SOS</Text>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: "#d90429",
    justifyContent: "center",
    alignItems: "center",
    elevation: 8,
  },
  text: {
    color: "#fff",
    fontSize: 40,
    fontWeight: "bold",
  },
  disabled: {
    backgroundColor: "#9e2a2b",
  },
});
