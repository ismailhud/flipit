export type Mastery = 'new' | 'learning' | 'mastered';

export type Deck = {
  id: string;
  title: string;
  course: string;
  createdAt: string; // '2026-10-12'
  cardCount: number;
  mastery: Mastery;
  coverUrl: string;
  description?: string;
};

// A deck before the server gives it an id
export type DeckInput = Omit<Deck, "id">;

// What the form holds: every text value is a string, the choice is empty at the start
export type DeckFormValues = {
  title: string;
  course: string;
  createdAt: string; // 'YYYY-MM-DD' typed by the user
  cardCount: string; // '12' or '12,5' as typed
  mastery: Mastery | null;
  addNotes: boolean;
  notes: string;
};
