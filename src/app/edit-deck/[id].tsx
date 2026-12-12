import DeckForm from "@/components/DeckForm";
import EmptyState from "@/components/EmptyState";
import { FontSize } from "@/constants/theme";
import { getDeck } from "@/data/api";
import { useTheme } from "@/hooks/use-theme";
import { useDecksStore } from "@/store/decks-store";
import type { DeckFormValues } from "@/types";
import { toDeckInput, toFormValues } from "@/utils/deck-form";
import { Stack, useLocalSearchParams, useRouter } from "expo-router";
import { Pressable, Text } from "react-native";

export default function EditDeckScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const theme = useTheme();
  const router = useRouter();
  const deck = getDeck(id);
  const updateDeck = useDecksStore((s) => s.updateDeck);

  function close() {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace("/");
    }
  }

  const cancel = (
    <Stack.Screen
      options={{
        title: deck ? "Edit deck" : "Not found",
        headerLeft: () => (
          <Pressable onPress={close} accessibilityRole="button" hitSlop={8}>
            <Text style={{ color: theme.primary, fontSize: FontSize.body }}>
              Cancel
            </Text>
          </Pressable>
        ),
      }}
    />
  );

  // an unknown id shows a message, never an empty form
  if (!deck) {
    return (
      <>
        {cancel}
        <EmptyState
          title="Deck not found"
          message={`There is no deck with id ${id}.`}
        />
      </>
    );
  }

  async function submit(values: DeckFormValues) {
    await updateDeck(id, toDeckInput(values, deck?.coverUrl));
    close();
  }

  return (
    <>
      {cancel}
      <DeckForm
        initialValues={toFormValues(deck)}
        submitLabel="Save changes"
        onSubmit={submit}
      />
    </>
  );
}
