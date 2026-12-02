import { piatti } from "@/constants/piatti";
import { FlatList, StyleSheet, Text, View } from "react-native";

const MenuRistorante = () => {
  return (
    <View style={styles.container}>
      <FlatList
        data={piatti}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.itemContainer}>
            <Text style={styles.nome}>{item.nome}</Text>
            <Text style={styles.prezzo}>{item.prezzo} euro</Text>
          </View>
        )}
      />
    </View>
  );
};

export default MenuRistorante;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    gap: 8,
    justifyContent: "center",
    alignItems: "center",
  },
  itemContainer: {
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: "#ccc",
  },
  nome: {
    fontSize: 16,
    fontWeight: "bold",
  },
  prezzo: {
    fontSize: 14,
    color: "#555",
  },
});
