import EmptyState from "@/components/EmptyState";
import { FontSize, Radius, Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";
import { useDecksStore } from "@/store/decks-store";
import type { Mastery } from "@/types";
import { Link } from "expo-router";
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useShallow } from "zustand/react/shallow";

const LEVELS: Mastery[] = ["new", "learning", "mastered"];

export default function ProgressScreen() {
  const theme = useTheme();
  // useShallow compares decks and status one by one, so a new object
  // with the same values does not count as a change
  const { decks, status } = useDecksStore(
    useShallow((s) => ({ decks: s.decks, status: s.status })),
  );

  if (status !== "ready") {
    return (
      <View style={styles.center}>
        {status === "error" ? (
          <EmptyState
            title="Could not load decks"
            message="Try again from the Decks tab."
          />
        ) : (
          <ActivityIndicator size="large" color={theme.primary} />
        )}
      </View>
    );
  }

  // reduce without a starting value throws on an empty array, so check first
  if (decks.length === 0) {
    return (
      <EmptyState
        title="No decks yet"
        message="Add a deck and your progress will appear here."
      />
    );
  }

  // calculated from the store's data during render, never stored
  const totalCards = decks.reduce((sum, deck) => sum + deck.cardCount, 0);
  const biggest = decks.reduce((a, b) => (b.cardCount > a.cardCount ? b : a));

  // cards (not decks) at each mastery level
  const cardsByLevel = LEVELS.map((level) => ({
    level,
    cards: decks
      .filter((deck) => deck.mastery === level)
      .reduce((sum, deck) => sum + deck.cardCount, 0),
  }));

  return (
    <ScrollView contentContainerStyle={styles.scroll}>
      <View style={styles.totals}>
        <Text style={[styles.hero, { color: theme.primary }]}>
          {totalCards}
        </Text>
        <Text style={{ color: theme.muted, fontSize: FontSize.body }}>
          cards in {decks.length} decks
        </Text>
      </View>

      <View
        style={[
          styles.card,
          { backgroundColor: theme.card, borderColor: theme.border },
        ]}
      >
        <Text style={[styles.heading, { color: theme.text }]}>
          Cards by level
        </Text>
        {cardsByLevel.map(({ level, cards }) => (
          <View key={level} style={styles.barRow}>
            <View style={styles.barLabels}>
              <Text style={{ color: theme.text, fontSize: FontSize.body }}>
                {level}
              </Text>
              <Text style={{ color: theme.muted, fontSize: FontSize.body }}>
                {cards}
              </Text>
            </View>
            <View style={[styles.track, { backgroundColor: theme.border }]}>
              <View
                style={[
                  styles.fill,
                  {
                    backgroundColor: theme.primary,
                    width: `${totalCards ? (cards / totalCards) * 100 : 0}%`,
                  },
                ]}
              />
            </View>
          </View>
        ))}
      </View>

      <View
        style={[
          styles.card,
          { backgroundColor: theme.card, borderColor: theme.border },
        ]}
      >
        <Text style={[styles.heading, { color: theme.text }]}>
          Biggest deck
        </Text>
        <Text style={{ color: theme.text, fontSize: FontSize.body }}>
          {biggest.title} · {biggest.cardCount} cards
        </Text>
        <Link
          href={{ pathname: "/deck/[id]", params: { id: biggest.id } }}
          style={[styles.link, { color: theme.primary }]}
        >
          Open deck
        </Link>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: "center", justifyContent: "center" },
  scroll: { padding: Spacing.md, gap: Spacing.md },
  totals: { alignItems: "center", paddingVertical: Spacing.md },
  hero: { fontSize: 48, fontWeight: "bold" },
  card: {
    padding: Spacing.md,
    gap: Spacing.sm,
    borderRadius: Radius.md,
    borderWidth: 1,
  },
  heading: { fontSize: FontSize.title, fontWeight: "bold" },
  barRow: { gap: Spacing.xs },
  barLabels: { flexDirection: "row", justifyContent: "space-between" },
  track: { height: 8, borderRadius: Radius.pill, overflow: "hidden" },
  fill: { height: 8, borderRadius: Radius.pill },
  link: { fontSize: FontSize.body, fontWeight: "600" },
});
