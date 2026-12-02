import { Contatto } from "@/types/moduloContatti";
import { useState } from "react";
import { Button, StyleSheet, TextInput, View } from "react-native";

const ModuloContatti = () => {
  // Dichiaro e inizializzo lo stato del componente come oggetto dell'interfacci Contatto con i campi inizializzati a stringhe vuote
  const [contatto, setContatto] = useState<Contatto>({
    nome: "",
    email: "",
    messaggio: "",
  });
  // Questa funzione prende in input la chiave di contatto e il suo valore
  const handleChange = (name: keyof Contatto, value: string) => {
    // Tramite setter state aggiorna il valore attuale dello stato
    setContatto((prevContatto) => ({
      // Tramite spread operator espando il valore attuale dello stato cosi da non sovrascrivere i vecchi valori
      ...prevContatto,
      //  e associo il nuovo valore a quella specifica chiave
      [name]: value,
    }));
  };

  const onSubmit = () => {
    console.log("Dati inviati:", contatto);
  };
  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Nome"
        style={styles.input}
        value={contatto.nome}
        onChangeText={(txt) => handleChange("nome", txt)}
      />
      <TextInput
        placeholder="Email"
        keyboardType="email-address"
        style={styles.input}
        value={contatto.email}
        onChangeText={(txt) => handleChange("email", txt)}
      />
      <TextInput
        placeholder="Messaggio"
        style={styles.input}
        value={contatto.messaggio}
        onChangeText={(txt) => handleChange("messaggio", txt)}
      />
      <Button title="Invia i dati" onPress={onSubmit} />
    </View>
  );
};

export default ModuloContatti;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    gap: 8,
    justifyContent: "center",
    alignItems: "stretch",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    borderRadius: 6,
  },
});
