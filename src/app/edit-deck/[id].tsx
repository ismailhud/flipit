import DeckForm from "@/components/DeckForm";
import EmptyState from "@/components/EmptyState";
import { FontSize } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";
import { useDeck, useDecksStore } from "@/store/decks-store";
import type { DeckFormValues } from "@/types";
import { toDeckInput, toFormValues } from "@/utils/deck-form";
import { Stack, useLocalSearchParams, useRouter } from "expo-router";
import { ActivityIndicator, Pressable, Text, View } from "react-native";

export default function EditDeckScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const theme = useTheme();
  const router = useRouter();
  const deck = useDeck(id);
  const status = useDecksStore((s) => s.status);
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
        title: deck || status !== "ready" ? "Edit deck" : "Not found",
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

  // opened by address: show the form only once the decks are loaded,
  // so it starts filled in instead of empty
  if (status !== "ready") {
    return (
      <>
        {cancel}
        <View
          style={{ flex: 1, alignItems: "center", justifyContent: "center" }}
        >
          <ActivityIndicator size="large" color={theme.primary} />
        </View>
      </>
    );
  }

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

  // updateDeck saves at once now (no server), so there is nothing to wait for
  async function submit(values: DeckFormValues) {
    updateDeck(id, toDeckInput(values, deck?.coverUrl));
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
