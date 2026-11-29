/*
Navigator tree

Root Stack
├── (tabs)                      NativeTabs, no header of its own
│   ├── (decks)                 Stack       tab "Decks"
│   │   ├── index               /           list of decks
│   │   └── deck/[id]           /deck/4     deck details
│   └── progress                Stack       tab "Progress"
│       └── index               /progress   totals and biggest deck
├── about                       /about      pushed over the tabs
├── new-deck                    /new-deck   modal over the tabs
└── +not-found                  wrong addresses
*/

import { FontSize } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";
import { Link, Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";

export default function RootLayout() {
  const theme = useTheme();
  return (
    <>
      <StatusBar style="auto" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: theme.background },
          headerTintColor: theme.text,
          headerShadowVisible: false,
          contentStyle: { backgroundColor: theme.background },
        }}
      >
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
        <Stack.Screen name="about" options={{ title: "About" }} />
        <Stack.Screen name="deck/[id]" options={{ title: "" }} />
      </Stack>
    </>
  );
}