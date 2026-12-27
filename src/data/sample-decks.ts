import type { Deck } from "@/types";

// the decks a new install starts with
export const sampleDecks: Deck[] = [
  {
    id: "1",
    title: "SQL Basics",
    course: "Databases",
    createdAt: "2026-10-02",
    cardCount: 24,
    mastery: "learning",
    coverUrl:
      "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=600&q=80&auto=format&fit=crop",
    description: "Keys, joins and normalisation for the midterm.",
  },
  {
    id: "2",
    title: "React Hooks",
    course: "Cross-Platform Development",
    createdAt: "2026-10-05",
    cardCount: 18,
    mastery: "new",
    coverUrl:
      "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=600&q=80&auto=format&fit=crop",
  },
  {
    id: "3",
    title: "OSI Model",
    course: "Computer Networks",
    createdAt: "2026-10-08",
    cardCount: 14,
    mastery: "mastered",
    coverUrl:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&q=80&auto=format&fit=crop",
    description: "The seven layers and their protocols.",
  },
  {
    id: "4",
    title: "Phrasal Verbs",
    course: "English",
    createdAt: "2026-10-11",
    cardCount: 40,
    mastery: "learning",
    coverUrl:
      "https://images.unsplash.com/photo-1758726535099-5b7ff51bcc55?w=600&q=80&auto=format&fit=crop",
  },
  {
    id: "5",
    title: "Data Structures",
    course: "Algorithms",
    createdAt: "2026-10-14",
    cardCount: 31,
    mastery: "new",
    coverUrl:
      "https://images.unsplash.com/photo-1644088379091-d574269d422f?w=600&q=80&auto=format&fit=crop",
    description: "Stacks, queues, trees and Big-O.",
  },
];
