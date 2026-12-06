import type { DeckFormValues } from "@/types";
import { today } from "./format";

export type DeckFormErrors = Partial<Record<keyof DeckFormValues, string>>;

// '11,5' -> 11.5; anything that is not a number -> NaN
export function parseNumber(text: string): number {
  const clean = text.trim().replace(",", ".");
  return clean === "" ? NaN : Number(clean);
}

// true only for real calendar dates: '2026-02-30' is rejected
function isRealDate(text: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(text)) return false;
  const [y, m, d] = text.split("-").map(Number);
  const date = new Date(Date.UTC(y, m - 1, d));
  return (
    date.getUTCFullYear() === y &&
    date.getUTCMonth() === m - 1 &&
    date.getUTCDate() === d
  );
}

// Pure: the same values and date always give the same messages.
// todayDate is a parameter so a rule can be checked with a fixed date.
export function validateDeck(
  values: DeckFormValues,
  todayDate: string = today(),
): DeckFormErrors {
  const errors: DeckFormErrors = {};

  const title = values.title.trim();
  if (!title) errors.title = "Enter a title.";
  else if (title.length > 40) errors.title = "Use at most 40 characters.";

  if (!values.course.trim()) errors.course = "Enter the course.";

  const date = values.createdAt.trim();
  if (!date) errors.createdAt = "Enter a date.";
  else if (!isRealDate(date))
    errors.createdAt = "Use a real date like 2026-10-02.";
  else if (date > todayDate) errors.createdAt = "The date cannot be in the future.";

  const cards = parseNumber(values.cardCount);
  if (values.cardCount.trim() === "") errors.cardCount = "Enter the number of cards.";
  else if (Number.isNaN(cards)) errors.cardCount = "Enter a number.";
  else if (cards < 0) errors.cardCount = "Cards cannot be negative.";
  else if (!Number.isInteger(cards)) errors.cardCount = "Use a whole number of cards.";
  else if (cards > 500) errors.cardCount = "Use at most 500 cards.";

  if (values.mastery === null) errors.mastery = "Choose a mastery level.";

  if (values.addNotes) {
    const notes = values.notes.trim();
    if (!notes) errors.notes = "Write a note or turn the switch off.";
    else if (notes.length > 200) errors.notes = "Use at most 200 characters.";
  }

  return errors;
}
