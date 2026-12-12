import type { Deck, DeckInput } from "@/types";
import { decks } from "./decks";

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function fetchDecks(
  options: { fail?: boolean } = {},
): Promise<Deck[]> {
  await wait(800);
  if (options.fail) throw new Error("Could not load decks");
  return [...decks]; // a new array, so React sees a change
}

export function getDeck(id: string): Deck | undefined {
  return decks.find((deck) => deck.id === id);
}

// fake server: wait, give the deck an id, put it first in the array
export async function saveDeck(input: DeckInput): Promise<Deck> {
  await wait(600);
  const nextId = Math.max(0, ...decks.map((deck) => Number(deck.id))) + 1;
  const deck: Deck = { ...input, id: String(nextId) };
  decks.unshift(deck);
  return deck;
}

// fake server: wait, then replace the deck with the same id
export async function updateDeck(id: string, input: DeckInput): Promise<Deck> {
  await wait(600);
  const index = decks.findIndex((deck) => deck.id === id);
  if (index === -1) throw new Error("Deck not found");
  const deck: Deck = { ...input, id };
  decks[index] = deck;
  return deck;
}

// fake server: wait, then remove the deck with this id
export async function deleteDeck(id: string): Promise<void> {
  await wait(400);
  const index = decks.findIndex((deck) => deck.id === id);
  if (index === -1) throw new Error("Deck not found");
  decks.splice(index, 1);
}
