import { Stack } from 'expo-router';

export default function Layout() {
  return (
    <Stack>
      <Stack.Screen name="Index" options={{ headerShown: false }} />
      <Stack.Screen name="Consultar" options={{ headerShown: false }} />
      <Stack.Screen name="Atualizar" options={{ headerShown: false }} />
    </Stack>
  );
}