import { FontSize, Radius, Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";
import { Stack, useRouter } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

export default function NewDeckScreen() {
  const theme = useTheme();
  const router = useRouter();

  // used by both Cancel and Done; opened directly (new tab, deep link) there is nothing to go back to
  function close() {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace("/");
    }
  }

  return (
    <View style={styles.container}>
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
      <Text style={{ color: theme.text, fontSize: FontSize.body }}>
        The form for creating a deck arrives in Week 9.
      </Text>
      <Pressable
        onPress={close}
        accessibilityRole="button"
        style={[styles.button, { backgroundColor: theme.primary }]}
      >
        <Text style={[styles.buttonText, { color: theme.onPrimary }]}>Done</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: Spacing.lg, gap: Spacing.md },
  button: {
    alignSelf: "flex-start",
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    borderRadius: Radius.pill,
  },
  buttonText: { fontSize: FontSize.body, fontWeight: "600" },
});
