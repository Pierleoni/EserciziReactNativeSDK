import { Ionicons } from "@expo/vector-icons";
import { Link, type Href } from "expo-router";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";

type MenuItem = {
  href: Href;
  title: string;
  icon: keyof typeof Ionicons.glyphMap;
};

const MENU_ITEMS: MenuItem[] = [
  {
    href: "/menu/MenuRistorante",
    title: "Menù",
    icon: "restaurant-outline",
  },
  {
    href: "/menu/Termostato",
    title: "Termostato",
    icon: "thermometer-outline",
  },
  {
    href: "/menu/CampoRicerca",
    title: "Campo di Ricerca",
    icon: "search-outline",
  },
  {
    href: "/menu/MessaggioSegreto",
    title: "Messaggio Segreto",
    icon: "megaphone-outline",
  },
  {
    href: "/menu/GalleriaFoto",
    title: "Galleria Delle Foto",
    icon: "image-outline",
  },
  {
    href: "/menu/ModuloContatti",
    title: "Modulo Contatti",
    icon: "person-outline",
  },
  {
    href: "/menu/Bin2Dec",
    title: "Convertitore Binario a Decimale",
    icon: "calculator-outline",
  },
  {
    href: "/menu/WorkingApi",
    title: "Lista Utenti",
    icon: "people-outline",
  },
];

export default function MenuScreen() {
  return (
    <View style={styles.container}>
      <FlatList
        data={MENU_ITEMS}
        keyExtractor={(item) => item.title}
        renderItem={({ item }) => (
          <Link href={item.href} asChild>
            <Pressable style={styles.row}>
              <Ionicons name={item.icon} size={24} color="#333" />
              <Text style={styles.label}>{item.title}</Text>
              <Ionicons name="chevron-forward" size={20} color="#999" />
            </Pressable>
          </Link>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#ccc",
  },
  label: {
    flex: 1,
    fontSize: 16,
  },
});
