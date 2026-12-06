# Flipit

Flipit is a flashcard app for students to create decks for their courses and fill them with question-and-answer cards. Students practise in a quiz mode that tracks which cards they know and which they still need to review.

## Screenshots

![Home in light mode](docs/home-light.png)
![Home in dark mode](docs/home-dark.png)
<img src="docs/decks-tab.png" alt="Decks tab" width="320">
<img src="docs/progress-tab.png" alt="Progress tab" width="320">
<img src="docs/decks-tab-dark.png" alt="Decks tab in dark mode" width="320">
<img src="docs/progress-tab-dark.png" alt="Progress tab in dark mode" width="320">



## Run the project

npm install
npx expo start

## Deck form

| Field | Input | Keyboard | Rule |
| --- | --- | --- | --- |
| Title | text | default, capitalise words, Next | Required, not only spaces, at most 40 characters |
| Course | text | default, capitalise words, Next | Required, not only spaces |
| Mastery | choice (chips: new, learning, mastered) | none | One must be chosen |
| Add notes | switch | none | Shows the notes field when on |
| Notes | text (multiline), only when the switch is on | default, sentences | Required when shown, at most 200 characters |
| Created on | text, YYYY-MM-DD | numbers and punctuation, Next | Must be a real date, not in the future |
| Cards | number | number pad (last in the Next chain) | Whole number from 0 to 500 (a decimal such as `11,5` is rejected with a message) |

The id and the cover image are filled in by the app, not by the user.

## Features

- ✅ List of decks (fake API with mock data)
- ✅ Deck details screen (`/deck/[id]`) opened from the list
- ✅ About screen and a not-found screen for wrong addresses
- ✅ Shared theme with light and dark mode
- ✅ Responsive layout (1, 2 or 3 columns)
- ✅ FlatList with header, empty, loading and error states
- ✅ Pull-to-refresh
- ✅ Filter and sort chips
- ✅ Long press to delete a deck
- ✅ Create and edit decks with one validated form (right keyboards, Next key, keyboard-safe layout, no double saves)
- 🔲 Add and edit cards inside a deck
- 🔲 Quiz mode with card flip
- ✅ Two tabs (Decks, Progress), each with its own Stack, and a New deck modal
- ✅ Progress tab with totals, cards by level and a link to the biggest deck
- 🔲 Login and data in Supabase
- 🔲 Card photos and haptic feedback
- 🔲 Android APK
