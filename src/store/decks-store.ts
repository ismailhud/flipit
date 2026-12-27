import * as api from "@/data/api";
import type { Deck, DeckInput } from "@/types";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

export type DecksStatus = "idle" | "loading" | "error" | "ready";

type DecksState = {
  decks: Deck[];
  status: DecksStatus;
  load: () => Promise<void>;
  refresh: () => Promise<void>;
  addDeck: (input: DeckInput) => Promise<Deck>;
  updateDeck: (id: string, input: DeckInput) => Promise<void>;
  deleteDeck: (id: string) => Promise<void>;
};

// the only place that talks to the fake server; persist saves the decks on the device
export const useDecksStore = create<DecksState>()(
  persist(
    (set, get) => ({
      decks: [],
      status: "idle",

      load: async () => {
        if (get().status === "loading") return;
        set({ status: "loading" });
        try {
          const decks = await api.fetchDecks();
          set({ decks, status: "ready" });
        } catch {
          set({ status: "error" });
        }
      },

      // pull-to-refresh: keep the old decks on screen if it fails
      refresh: async () => {
        try {
          const decks = await api.fetchDecks();
          set({ decks, status: "ready" });
        } catch {
          // keep what we have
        }
      },

      // every change makes a new array: spread, map and filter, never push or splice
      addDeck: async (input) => {
        const deck = await api.saveDeck(input);
        set((state) => ({ decks: [deck, ...state.decks] }));
        return deck;
      },

      updateDeck: async (id, input) => {
        const updated = await api.updateDeck(id, input);
        set((state) => ({
          decks: state.decks.map((deck) => (deck.id === id ? updated : deck)),
        }));
      },

      deleteDeck: async (id) => {
        await api.deleteDeck(id);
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

// one deck by id, or undefined if it is not loaded or does not exist
export function useDeck(id: string): Deck | undefined {
  return useDecksStore((state) => state.decks.find((deck) => deck.id === id));
}
