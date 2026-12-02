import CardUtente from "@/components/CardUtente";
import { StyleSheet, View } from "react-native";

export default function CardUtenteScreen() {
  return (
    <View style={styles.container}>
      <CardUtente
        nome="Pippo"
        email="example@mail.com"
        imgURL="https://reactnative.dev/img/tiny_logo.png"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
