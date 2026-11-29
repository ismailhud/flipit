import { FontSize } from "@/constants/theme";
import { useHeaderOptions } from "@/hooks/use-header-options";
import { useTheme } from "@/hooks/use-theme";
import { Link, Stack } from "expo-router";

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
            <Link href="/about" style={{ color: theme.primary, fontSize: FontSize.body }}>
              About
            </Link>
          ),
        }}
      />
      <Stack.Screen name="deck/[id]" options={{ title: "" }} />
    </Stack>
  );
}
