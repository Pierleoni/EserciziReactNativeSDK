import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false, // nasconde l'header per TUTTI gli screen dello stack
      }}
    />
  );
}
