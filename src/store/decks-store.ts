import * as api from "@/data/api";
import type { Deck } from "@/types";
import { create } from "zustand";

export type DecksStatus = "idle" | "loading" | "error" | "ready";

type DecksState = {
  decks: Deck[];
  status: DecksStatus;
  load: () => Promise<void>;
};

// the only place that talks to the fake server
export const useDecksStore = create<DecksState>()((set, get) => ({
  decks: [],
  status: "idle",

  load: async () => {
    console.log("load decks"); // Task 2 check, removed in Task 3
    if (get().status === "loading") return;
    set({ status: "loading" });
    try {
      const decks = await api.fetchDecks();
      set({ decks, status: "ready" });
    } catch {
      set({ status: "error" });
    }
  },
}));
