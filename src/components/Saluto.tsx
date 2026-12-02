import { SalutoProps } from "@/types/saluto";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

const Saluto = ({ name }: SalutoProps) => {
  return (
    <View>
      <Text>Benvenuto {name} nel mio primo componente React </Text>
    </View>
  );
};

export default Saluto;

const styles = StyleSheet.create({
  container: {},
});
