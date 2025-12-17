import { colors } from "@/constants/theme";
import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: {
          backgroundColor: colors.background,
        },
        headerTitleStyle: {
          color: colors.textPrimary,
          fontWeight: "600",
        },
        headerTintColor: colors.primary,
        headerTitleAlign: "center",
      }}
    >
      <Stack.Screen name="index" options={{ title: "Contacts" }} />

      <Stack.Screen name="add" options={{ title: "Add Contact" }} />

      <Stack.Screen name="search" options={{ title: "Search" }} />

      <Stack.Screen
        name="details/[id]"
        options={{ title: "Contact Details" }}
      />

      <Stack.Screen name="edit/[id]" options={{ title: "Edit Contact" }} />
    </Stack>
  );
}
