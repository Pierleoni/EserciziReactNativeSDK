import { useState } from "react";
import {
  Alert,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

const Bin2Dec = () => {
  const [num1, setNum1] = useState<string>("");
  const [num2, setNum2] = useState<string>("");
  const [risultatoSomma, setRisultatoSomma] = useState<number | null>(null);
  const [risultatoSott, setRisultatoSott] = useState<number | null>(null);
  const binaryRegex = /^[01]+$/;

  function isValid(value: string) {
    return binaryRegex.test(value);
  }

  function converterBinToDecSomma() {
    const res = Number.parseInt(num1, 2);
    const res2 = Number.parseInt(num2, 2);
    return res + res2;
  }
  function converterBinToDecSott() {
    const res = Number.parseInt(num1, 2);
    const res2 = Number.parseInt(num2, 2);
    return res - res2;
  }

  function handleConvert() {
    if (!isValid(num1) || !isValid(num2)) {
      Alert.alert("Errore!", "Inserire un numero binario corretto");
      return;
    }
    setRisultatoSomma(converterBinToDecSomma());
    setRisultatoSott(converterBinToDecSott());
  }
  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        value={num1}
        onChangeText={(txt) => setNum1(txt)}
        placeholder="Inserire il valore binario"
      />
      <TextInput
        style={styles.input}
        value={num2}
        onChangeText={(txt) => setNum2(txt)}
        placeholder="Inserire il valore binario"
      />

      <Pressable style={styles.btn} onPress={handleConvert}>
        <Text style={styles.btnText}>Converti</Text>
      </Pressable>

      {risultatoSomma !== null && risultatoSott !== null && (
        <>
          <Text style={styles.risultato}>
            Somma decimale: {risultatoSomma}
          </Text>
          <Text style={styles.risultato}>
            Sottrazione decimale: {risultatoSott}
          </Text>
        </>
      )}
    </View>
  );
};

export default Bin2Dec;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    gap: 8,
    justifyContent: "center",
    alignItems: "center",
  },
  input: {
    height: 40,
    margin: 12,
    borderWidth: 1,
    borderRadius: 5,
    padding: 10,
  },
  btn: {
    backgroundColor: "#303cc0dc",
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    margin: 5,
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 24,
    minHeight: 48,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#1e2a8a",
  },
  btnText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "600",
    textAlign: "center",
  },
  risultato: {
    fontSize: 18,
    fontWeight: "bold",
  },
});
