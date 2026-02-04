import { Stack } from "expo-router";

export default function AuthLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>  // Default headers on
      <Stack.Screen name="login" options={{ title: "Login" }} />
    </Stack>
  );
}
