import CardUtente from "@/components/CardUtente";
import Saluto from "@/components/Saluto";

import { StyleSheet, View } from "react-native";

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Saluto name="Mario" />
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
    flexDirection: "row",
  },
});
