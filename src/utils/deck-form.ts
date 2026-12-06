import type { DeckFormValues, DeckInput } from "@/types";
import { parseNumber } from "./validate";

const DEFAULT_COVER =
  "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=600&q=80&auto=format&fit=crop";

// Strings from the form -> the data type. Call it only after validation passed.
export function toDeckInput(values: DeckFormValues): DeckInput {
  return {
    title: values.title.trim(),
    course: values.course.trim(),
    createdAt: values.createdAt.trim(),
    cardCount: parseNumber(values.cardCount),
    mastery: values.mastery ?? "new",
    coverUrl: DEFAULT_COVER,
    description: values.addNotes ? values.notes.trim() : undefined,
  };
}
