import { FontSize, Radius, Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";
import FormField from "@/components/FormField";
import type { DeckFormValues } from "@/types";
import { Stack, useRouter } from "expo-router";
import { useRef, useState } from "react";
import {
  Pressable,
  StyleSheet,
  Text,
  type TextInputInstance,
  View,
} from "react-native";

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
  const [values, setValues] = useState<DeckFormValues>(emptyValues);

  // refs for the Next chain: title -> course -> date -> cards
  const courseRef = useRef<TextInputInstance>(null);
  const dateRef = useRef<TextInputInstance>(null);
  const cardsRef = useRef<TextInputInstance>(null);

  function set<K extends keyof DeckFormValues>(key: K, value: DeckFormValues[K]) {
    setValues((v) => ({ ...v, [key]: value }));
  }

  function save() {
    console.log(values);
  }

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
      <FormField
        label="Title"
        value={values.title}
        onChangeText={(t) => set("title", t)}
        placeholder="SQL Basics"
        autoCapitalize="words"
        returnKeyType="next"
        submitBehavior="submit"
        onSubmitEditing={() => courseRef.current?.focus()}
      />
      <FormField
        ref={courseRef}
        label="Course"
        value={values.course}
        onChangeText={(t) => set("course", t)}
        placeholder="Databases"
        autoCapitalize="words"
        returnKeyType="next"
        submitBehavior="submit"
        onSubmitEditing={() => dateRef.current?.focus()}
      />
      <FormField
        ref={dateRef}
        label="Created on (YYYY-MM-DD)"
        value={values.createdAt}
        onChangeText={(t) => set("createdAt", t)}
        placeholder="2026-10-02"
        keyboardType="numbers-and-punctuation"
        autoCapitalize="none"
        autoCorrect={false}
        returnKeyType="next"
        submitBehavior="submit"
        onSubmitEditing={() => cardsRef.current?.focus()}
      />
      <FormField
        ref={cardsRef}
        label="Cards"
        value={values.cardCount}
        onChangeText={(t) => set("cardCount", t)}
        placeholder="24"
        keyboardType="number-pad"
        returnKeyType="done"
      />
      <Pressable
        onPress={save}
        accessibilityRole="button"
        style={[styles.button, { backgroundColor: theme.primary }]}
      >
        <Text style={[styles.buttonText, { color: theme.onPrimary }]}>Save</Text>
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
