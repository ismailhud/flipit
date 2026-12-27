import { FontSize, Radius, Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";
import { useDecksStore } from "@/store/decks-store";
import {
  Alert,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
} from "react-native";

export default function AboutScreen() {
  const theme = useTheme();
  const resetDecks = useDecksStore((s) => s.resetDecks);

  function confirmReset() {
    const message = "Your decks will be replaced by the sample decks.";
    if (Platform.OS === "web") {
      // Alert.alert does nothing in the browser, so use the browser's dialog
      if (window.confirm(`Reset sample data? ${message}`)) {
        resetDecks();
      }
      return;
    }
    Alert.alert("Reset sample data?", message, [
      { text: "Cancel", style: "cancel" },
      { text: "Reset", style: "destructive", onPress: () => resetDecks() },
    ]);
  }

  return (
    <ScrollView contentContainerStyle={styles.content}>
      <Text style={[styles.title, { color: theme.text }]}>Flipit</Text>
      <Text style={[styles.body, { color: theme.muted }]}>
        Flipit is a flashcard app for students. Create a deck for each course,
        fill it with question-and-answer cards, and practise in a quiz mode that
        tracks which cards you know and which you still need to review.
      </Text>
      <Text style={[styles.body, { color: theme.muted }]}>
        Made with React Native and Expo for IT 3003 Cross-Platform Development
        at International Burch University.
      </Text>

      <Pressable
        onPress={confirmReset}
        accessibilityRole="button"
        style={({ pressed }) => [
          styles.button,
          { borderColor: theme.danger },
          pressed && styles.pressed,
        ]}
      >
        <Text style={[styles.buttonText, { color: theme.danger }]}>
          Reset sample data
        </Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { padding: Spacing.md, gap: Spacing.md },
  title: { fontSize: FontSize.hero, fontWeight: "bold" },
  body: { fontSize: FontSize.body, lineHeight: 24 },
  button: {
    alignItems: "center",
    paddingVertical: Spacing.sm,
    borderRadius: Radius.pill,
    borderWidth: 1,
  },
  buttonText: { fontSize: FontSize.body, fontWeight: "600" },
  pressed: { opacity: 0.6 },
});
