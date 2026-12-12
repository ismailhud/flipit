import { FontSize, Spacing } from "@/constants/theme";
import { useHeaderOptions } from "@/hooks/use-header-options";
import { useTheme } from "@/hooks/use-theme";
import { Link, Stack } from "expo-router";
import { View } from "react-native";

// /deck/4 opened by address gets the list underneath it, so the back arrow works
export const unstable_settings = { anchor: "index" };

export default function DecksLayout() {
  const theme = useTheme();
  const headerOptions = useHeaderOptions();
  return (
    <Stack screenOptions={headerOptions}>
      <Stack.Screen
        name="index"
        options={{
          title: "My decks",
          headerRight: () => (
            <View style={{ flexDirection: "row", gap: Spacing.md }}>
              <Link
                href="/new-deck"
                style={{ color: theme.primary, fontSize: FontSize.body }}
              >
                Add
              </Link>
              <Link
                href="/about"
                style={{ color: theme.primary, fontSize: FontSize.body }}
              >
                About
              </Link>
            </View>
          ),
        }}
      />
      <Stack.Screen name="deck/[id]" options={{ title: "" }} />
    </Stack>
  );
}
