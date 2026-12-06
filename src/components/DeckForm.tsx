import FilterChip from "@/components/FilterChip";
import FormField from "@/components/FormField";
import { FontSize, Radius, Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";
import type { DeckFormValues, Mastery } from "@/types";
import { validateDeck } from "@/utils/validate";
import { useHeaderHeight } from "expo-router/react-navigation";
import { useRef, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  type TextInputInstance,
  View,
} from "react-native";

const LEVELS: Mastery[] = ["new", "learning", "mastered"];

type DeckFormProps = {
  initialValues: DeckFormValues;
  submitLabel: string;
  // called with valid values; the screen saves and closes
  onSubmit: (values: DeckFormValues) => Promise<void>;
};

// One form for creating and editing: the screen decides where the values go.
export default function DeckForm({
  initialValues,
  submitLabel,
  onSubmit,
}: DeckFormProps) {
  const theme = useTheme();
  const headerHeight = useHeaderHeight();
  const [values, setValues] = useState<DeckFormValues>(initialValues);

  // refs for the Next chain: title -> course -> date -> cards
  const courseRef = useRef<TextInputInstance>(null);
  const dateRef = useRef<TextInputInstance>(null);
  const cardsRef = useRef<TextInputInstance>(null);

  function set<K extends keyof DeckFormValues>(key: K, value: DeckFormValues[K]) {
    setValues((v) => ({ ...v, [key]: value }));
  }

  // computed on every render, never stored; shown only after the first Save
  const [submitted, setSubmitted] = useState(false);
  const errors = validateDeck(values);
  const shown = submitted ? errors : {};

  // a ref blocks a second tap in the same moment, before the state has updated
  const [saving, setSaving] = useState(false);
  const savingRef = useRef(false);

  async function save() {
    if (savingRef.current) return;
    setSubmitted(true);
    if (Object.keys(errors).length > 0) return;
    savingRef.current = true;
    setSaving(true);
    try {
      await onSubmit(values);
    } catch {
      Alert.alert("Could not save", "Please try again.");
      savingRef.current = false;
      setSaving(false);
    }
  }

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      // Android: pad the view by the keyboard height. iOS: the ScrollView below
      // adjusts itself, which also works inside a modal sheet.
      behavior={Platform.OS === "ios" ? undefined : "padding"}
      keyboardVerticalOffset={headerHeight}
    >
      <ScrollView
        contentContainerStyle={styles.container}
        automaticallyAdjustKeyboardInsets
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode={Platform.OS === "ios" ? "interactive" : "on-drag"}
      >
      <FormField
        label="Title"
        value={values.title}
        error={shown.title}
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
        error={shown.course}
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
        error={shown.createdAt}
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
        error={shown.cardCount}
        onChangeText={(t) => set("cardCount", t)}
        placeholder="24"
        keyboardType="number-pad"
        returnKeyType="done"
      />
      <View style={styles.group}>
        <Text style={[styles.label, { color: theme.text }]}>Mastery</Text>
        <View style={styles.chips}>
          {LEVELS.map((level) => (
            <FilterChip
              key={level}
              label={level}
              selected={values.mastery === level}
              onPress={() => set("mastery", level)}
            />
          ))}
        </View>
        {shown.mastery ? (
          <Text style={[styles.error, { color: theme.danger }]}>
            {shown.mastery}
          </Text>
        ) : null}
      </View>
      <View style={styles.switchRow}>
        <Text style={[styles.label, { color: theme.text }]}>Add notes</Text>
        <Switch
          value={values.addNotes}
          onValueChange={(on) => set("addNotes", on)}
          trackColor={{ true: theme.primary }}
          accessibilityLabel="Add notes"
        />
      </View>
      {values.addNotes ? (
        <FormField
          label="Notes"
          value={values.notes}
          onChangeText={(t) => set("notes", t)}
          error={shown.notes}
          placeholder="What is this deck for?"
          multiline
          style={styles.notes}
        />
      ) : null}
      <Pressable
        onPress={save}
        disabled={saving}
        accessibilityRole="button"
        accessibilityState={{ busy: saving }}
        style={[styles.button, { backgroundColor: theme.primary }]}
      >
        {saving ? (
          <ActivityIndicator color={theme.onPrimary} />
        ) : (
          <Text style={[styles.buttonText, { color: theme.onPrimary }]}>
            {submitLabel}
          </Text>
        )}
      </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  container: { padding: Spacing.lg, gap: Spacing.md },
  group: { gap: Spacing.xs },
  label: { fontSize: FontSize.small, fontWeight: "600" },
  error: { fontSize: FontSize.small },
  chips: { flexDirection: "row", flexWrap: "wrap", gap: Spacing.sm },
  switchRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  notes: { minHeight: 96, textAlignVertical: "top", paddingTop: Spacing.sm },
  button: {
    alignSelf: "flex-start",
    alignItems: "center",
    minWidth: 96,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    borderRadius: Radius.pill,
  },
  buttonText: { fontSize: FontSize.body, fontWeight: "600" },
});
