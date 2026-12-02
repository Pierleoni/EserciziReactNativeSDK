import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

const Termostato = () => {
  const [temp, setTemp] = useState<number>(0);

  return (
    <View style={styles.container}>
      <Text style={styles.h}>{temp}</Text>
      <Pressable style={styles.btn} onPress={() => setTemp((prev) => prev + 1)}>
        <Text style={styles.btnText}>+</Text>
      </Pressable>
      <Pressable style={styles.btn} onPress={() => setTemp((prev) => prev - 1)}>
        <Text style={styles.btnText}>-</Text>
      </Pressable>
    </View>
  );
};

export default Termostato;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    gap: 8,
    justifyContent: "center",
    alignItems: "center",
  },
  h: {
    fontSize: 24,
    fontWeight: "bold",
  },
  btn: {
    backgroundColor: "#303cc0dc",
    elevation: 4, // ombra Android
    shadowColor: "#000", // ombra iOS
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    margin: 5,
    borderRadius: 8, // numero, non stringa
    paddingVertical: 12,
    paddingHorizontal: 24,
    minHeight: 48,
    alignItems: "center",
    justifyContent: "center",
    // se vuoi un bordo:
    borderWidth: 1,
    borderColor: "#1e2a8a",
  },
  // stile per il testo del bottone
  btnText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "600",
    textAlign: "center",
  },
});
