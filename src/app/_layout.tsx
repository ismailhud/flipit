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
├── edit-deck/[id]              /edit-deck/4  modal over the tabs
└── +not-found                  wrong addresses
*/

import { useHeaderOptions } from "@/hooks/use-header-options";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";

// a screen opened by address (/new-deck) gets the tabs underneath it
export const unstable_settings = { anchor: "(tabs)" };

export default function RootLayout() {
  const headerOptions = useHeaderOptions();
  return (
    <>
      <StatusBar style="auto" />
      <Stack screenOptions={headerOptions}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="about" options={{ title: "About" }} />
        <Stack.Screen
          name="new-deck"
          options={{ presentation: "modal", title: "New deck" }}
        />
        <Stack.Screen
          name="edit-deck/[id]"
          options={{ presentation: "modal", title: "Edit deck" }}
        />
      </Stack>
    </>
  );
}
