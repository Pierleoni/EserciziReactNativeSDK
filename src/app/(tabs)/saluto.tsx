import Saluto from "@/components/Saluto";
import { StyleSheet, View } from "react-native";

export default function SalutoScreen() {
  return (
    <View style={styles.container}>
      <Saluto name="Mario" />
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
