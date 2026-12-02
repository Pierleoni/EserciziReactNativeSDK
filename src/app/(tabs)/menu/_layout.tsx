import { Stack } from "expo-router";

export default function MenuStackLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: "Menu" }} />
      <Stack.Screen name="MenuRistorante" options={{ title: "Menù" }} />
      <Stack.Screen name="Termostato" options={{ title: "Termostato" }} />
      <Stack.Screen
        name="CampoRicerca"
        options={{ title: "Campo di Ricerca" }}
      />
      <Stack.Screen
        name="MessaggioSegreto"
        options={{ title: "Messaggio Segreto" }}
      />
      <Stack.Screen
        name="GalleriaFoto"
        options={{ title: "Galleria Delle Foto" }}
      />
      <Stack.Screen
        name="ModuloContatti"
        options={{ title: "Modulo Contatti" }}
      />
      <Stack.Screen
        name="Bin2Dec"
        options={{ title: "Convertitore Binario a Decimale" }}
      />
      <Stack.Screen name="WorkingApi" options={{ title: "Lista Utenti" }} />
    </Stack>
  );
}
