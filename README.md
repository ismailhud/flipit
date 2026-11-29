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

## Features

- [x] List of decks (fake API with mock data)
- [x] Deck details screen (`/deck/[id]`) opened from the list
- [x] About screen and a not-found screen for wrong addresses
- [x] Shared theme with light and dark mode
- [x] Responsive layout (1, 2 or 3 columns)
- [x] FlatList with header, empty, loading and error states
- [x] Pull-to-refresh
- [x] Filter and sort chips
- [x] Long press to delete a deck
- [ ] Add and edit decks and cards
- [ ] Quiz mode with card flip
- [x] Two tabs (Decks, Progress), each with its own Stack, and a New deck modal
- [x] Progress tab with totals, cards by level and a link to the biggest deck
- [ ] Login and data in Supabase
- [ ] Card photos and haptic feedback
- [ ] Android APK
