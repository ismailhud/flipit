import { sampleDecks } from "@/data/sample-decks";
import type { Deck, DeckInput } from "@/types";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

export type DecksStatus = "idle" | "loading" | "error" | "ready";

type DecksState = {
  decks: Deck[];
  status: DecksStatus; // Task 5 replaces this with a hydrated flag
  addDeck: (input: DeckInput) => Deck;
  updateDeck: (id: string, input: DeckInput) => void;
  deleteDeck: (id: string) => void;
};

// the device is the source of truth: persist saves the decks on every change
export const useDecksStore = create<DecksState>()(
  persist(
    (set) => ({
      decks: sampleDecks,
      status: "ready",

      // every change makes a new array: spread, map and filter, never push or splice
      addDeck: (input) => {
        const deck: Deck = { ...input, id: String(Date.now()) };
        set((state) => ({ decks: [deck, ...state.decks] }));
        return deck;
      },

      updateDeck: (id, input) => {
        set((state) => ({
          decks: state.decks.map((deck) =>
            deck.id === id ? { ...input, id } : deck,
          ),
        }));
      },

      deleteDeck: (id) => {
        set((state) => ({
          decks: state.decks.filter((deck) => deck.id !== id),
        }));
      },
    }),
    {
      name: "flipit-decks",
      storage: createJSONStorage(() => AsyncStorage),
      // save only the data, never the actions or the status
      partialize: (state) => ({ decks: state.decks }),
      version: 1,
    },
  ),
);

// one deck by id, or undefined if it does not exist
export function useDeck(id: string): Deck | undefined {
  return useDecksStore((state) => state.decks.find((deck) => deck.id === id));
}
