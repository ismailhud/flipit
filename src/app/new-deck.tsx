import DeckForm from "@/components/DeckForm";
import { FontSize } from "@/constants/theme";
import { saveDeck } from "@/data/api";
import { useTheme } from "@/hooks/use-theme";
import type { DeckFormValues } from "@/types";
import { toDeckInput } from "@/utils/deck-form";
import { Stack, useRouter } from "expo-router";
import { Pressable, Text } from "react-native";

const emptyValues: DeckFormValues = {
  title: "",
  course: "",
  createdAt: "",
  cardCount: "",
  mastery: null,
  addNotes: false,
  notes: "",
};

export default function NewDeckScreen() {
  const theme = useTheme();
  const router = useRouter();

  // opened directly (new tab, deep link) there is nothing to go back to
  function close() {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace("/");
    }
  }

  async function submit(values: DeckFormValues) {
    await saveDeck(toDeckInput(values));
    close();
  }

  return (
    <>
      <Stack.Screen
        options={{
          title: "New deck",
          headerLeft: () => (
            <Pressable onPress={close} accessibilityRole="button" hitSlop={8}>
              <Text style={{ color: theme.primary, fontSize: FontSize.body }}>
                Cancel
              </Text>
            </Pressable>
          ),
        }}
      />
      <DeckForm
        initialValues={emptyValues}
        submitLabel="Save"
        onSubmit={submit}
      />
    </>
  );
}
