import { CardUtenteProps } from "@/types/cardUtente";
import { Image, StyleSheet, Text, View } from "react-native";

const CardUtente = ({ nome, email, imgURL }: CardUtenteProps) => {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>{nome}</Text>
      <Text style={styles.p}>{email}</Text>
      <Image style={{width: 100, height: 100}} source={{uri: imgURL}} />
    </View>
  );
};

export default CardUtente;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    gap: 8,
    justifyContent: "center",
    alignItems: "center",
  },
  header: {
    fontSize: 24,
    color: "#c70e0eff",
  },
  p: {
    fontSize: 10,
    color: "#1b1919ff",
  },
});
