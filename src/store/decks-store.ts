import { sampleDecks } from "@/data/sample-decks";
import type { Deck, DeckInput } from "@/types";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

type DecksState = {
  decks: Deck[];
  hydrated: boolean; // true once the saved decks are read back from the device
  addDeck: (input: DeckInput) => Deck;
  updateDeck: (id: string, input: DeckInput) => void;
  deleteDeck: (id: string) => void;
  resetDecks: () => Promise<void>;
};

// the device is the source of truth: persist saves the decks on every change
export const useDecksStore = create<DecksState>()(
  persist(
    (set) => ({
      decks: sampleDecks,
      hydrated: false,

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

      // delete the saved copy, then start again from the sample decks
      // (persist saves the sample decks again right after the set)
      resetDecks: async () => {
        await useDecksStore.persist.clearStorage();
        set({ decks: sampleDecks });
      },
    }),
    {
      name: "flipit-decks",
      storage: createJSONStorage(() => AsyncStorage),
      // save only the data, never the actions or the hydrated flag
      partialize: (state) => ({ decks: state.decks }),
      version: 1,
      // runs after the saved decks are read back (or there were none)
      onRehydrateStorage: () => () => {
        useDecksStore.setState({ hydrated: true });
      },
    },
  ),
);

// one deck by id, or undefined if it does not exist
export function useDeck(id: string): Deck | undefined {
  return useDecksStore((state) => state.decks.find((deck) => deck.id === id));
}
