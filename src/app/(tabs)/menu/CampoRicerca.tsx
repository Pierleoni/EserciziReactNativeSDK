import { useState } from "react";
import { StyleSheet, Text, TextInput, View } from "react-native";

const CampoRicerca = () => {
  const [text, setText] = useState<string>("");

  return (
    <View style={styles.container}>
      <TextInput style={styles.input} value={text} onChangeText={setText} />
      <Text style={styles.p}>Stai cercando: {text}</Text>
    </View>
  );
};

export default CampoRicerca;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    gap: 8,
    justifyContent: "center",
    alignItems: "center",
  },
  input: {
    width: "100%",
    maxWidth: 400,
    height: 50,
    backgroundColor: "#ffffff",
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    color: "#333",
    borderWidth: 1,
    borderColor: "#ddd",
    // Ombra per iOS
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    // Ombra per Android
    elevation: 3,
  },
  p: {
    marginTop: 16,
    fontSize: 16,
    color: "#555",
    textAlign: "center",
    paddingHorizontal: 16,
  },
});
