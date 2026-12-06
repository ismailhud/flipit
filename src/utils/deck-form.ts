import type { Deck, DeckFormValues, DeckInput } from "@/types";
import { parseNumber } from "./validate";

const DEFAULT_COVER =
  "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=600&q=80&auto=format&fit=crop";

// A saved deck -> the strings the form edits
export function toFormValues(deck: Deck): DeckFormValues {
  return {
    title: deck.title,
    course: deck.course,
    createdAt: deck.createdAt,
    cardCount: String(deck.cardCount),
    mastery: deck.mastery,
    addNotes: Boolean(deck.description),
    notes: deck.description ?? "",
  };
}

// Strings from the form -> the data type. Call it only after validation passed.
export function toDeckInput(
  values: DeckFormValues,
  coverUrl: string = DEFAULT_COVER,
): DeckInput {
  return {
    title: values.title.trim(),
    course: values.course.trim(),
    createdAt: values.createdAt.trim(),
    cardCount: parseNumber(values.cardCount),
    mastery: values.mastery ?? "new",
    coverUrl,
    description: values.addNotes ? values.notes.trim() : undefined,
  };
}
