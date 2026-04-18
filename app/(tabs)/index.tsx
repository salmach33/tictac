import React, { useState } from "react";
import { View, Text, Pressable, StyleSheet } from "react-native";

export default function App() {
  const [count, setCount] = useState(0);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Compteur</Text>

      <Text style={styles.value}>{count}</Text>

      <Pressable
        style={styles.btn}
        onPress={() => setCount((c) => c + 1)}
      >
        <Text style={styles.btnText}>+1</Text>
      </Pressable>

      <Pressable
        style={[styles.btn, styles.btnSecondary]}
        onPress={() => setCount(0)}
      >
        <Text style={styles.btnText}>Reset</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 16,
  },
  title: {
    fontSize: 28,
    marginBottom: 12,
  },
  value: {
    fontSize: 48,
    marginBottom: 20,
  },
  btn: {
    paddingVertical: 12,
    paddingHorizontal: 28,
    borderRadius: 10,
    marginTop: 10,
    backgroundColor: "#111827",
  },
  btnSecondary: {
    backgroundColor: "#374151",
  },
  btnText: {
    color: "white",
    fontSize: 18,
    fontWeight: "600",
  },
});