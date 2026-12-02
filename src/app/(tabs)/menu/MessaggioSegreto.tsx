import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

const MessaggioSegreto = () => {
  const [shownTxt, setShownTxt] = useState<boolean>(false);
  return (
    <View style={styles.container}>
      <Pressable
        style={styles.btn}
        onPress={() => setShownTxt((prev) => !prev)}
      >
        <Text style={styles.btnText}>Mostra il messaggio</Text>
      </Pressable>
      {shownTxt && <Text>Hello World!</Text>}
    </View>
  );
};

export default MessaggioSegreto;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    gap: 8,
    justifyContent: "center",
    alignItems: "center",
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
