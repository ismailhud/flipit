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

```bash
npm install
npx expo start
```

Scan the QR code with Expo Go on your phone. Test the form on a real phone: the web version has no on-screen keyboard.

## Deck form

| Field      | Input                                        | Keyboard                            | Rule                                                                             |
| ---------- | -------------------------------------------- | ----------------------------------- | -------------------------------------------------------------------------------- |
| Title      | text                                         | default, capitalise words, Next     | Required, not only spaces, at most 40 characters                                 |
| Course     | text                                         | default, capitalise words, Next     | Required, not only spaces                                                        |
| Mastery    | choice (chips: new, learning, mastered)      | none                                | One must be chosen                                                               |
| Add notes  | switch                                       | none                                | Shows the notes field when on                                                    |
| Notes      | text (multiline), only when the switch is on | default, sentences                  | Required when shown, at most 200 characters                                      |
| Created on | text, YYYY-MM-DD                             | numbers and punctuation, Next       | Must be a real date, not in the future                                           |
| Cards      | number                                       | number pad (last in the Next chain) | Whole number from 0 to 500 (a decimal such as `11,5` is rejected with a message) |

The id and the cover image are filled in by the app, not by the user.

### How the form works

- `src/components/DeckForm.tsx` is one form used by both the **New deck** modal (`/new-deck`) and the **Edit deck** modal (`/edit-deck/[id]`). The screen passes `initialValues`, `submitLabel` and `onSubmit`.
- `src/components/FormField.tsx` is a label, an input and an error message, styled for light and dark mode.
- `src/utils/validate.ts` holds the pure `validateDeck(values, todayDate)` function. Errors are computed on every render and shown only after the first press of Save; the Save button is never disabled.
- Saving shows a spinner and ignores a second tap, so a double tap creates only one deck.
- The form sits in a `KeyboardAvoidingView` with a `ScrollView`, so the keyboard never covers the last field or the Save button.
- An unknown deck id on the edit screen shows "Deck not found" instead of an empty form.

## Features

- ✅ List of decks, starting with 5 sample decks
- ✅ Deck details screen (`/deck/[id]`) opened from the list
- ✅ About screen and a not-found screen for wrong addresses
- ✅ Shared theme with light and dark mode
- ✅ Responsive layout (1, 2 or 3 columns)
- ✅ FlatList with header, empty and loading states
- ✅ Filter and sort chips
- ✅ Long press to delete a deck
- ✅ Create and edit decks with one validated form (right keyboards, Next key, keyboard-safe layout, no double saves)
- 🔲 Add and edit cards inside a deck
- 🔲 Quiz mode with card flip
- ✅ Two tabs (Decks, Progress), each with its own Stack, and a New deck modal and an Edit deck modal
- ✅ Progress tab with totals, cards by level and a link to the biggest deck
- ✅ One Zustand store for the decks: read with selectors on every screen, changed only through actions
- ✅ Data saved on the device (Zustand `persist` + AsyncStorage): decks survive a restart, screens wait for hydration, Reset sample data on the About screen
- 🔲 Login and data in Supabase
- 🔲 Card photos and haptic feedback
- 🔲 Android APK

## State map

| State            | What it is                                               | Used by                                           | Local or global                                 |
| ---------------- | -------------------------------------------------------- | ------------------------------------------------- | ----------------------------------------------- |
| `decks`          | The array of decks                                       | Deck list, deck details, edit modal, Progress tab | **Global** (store)                              |
| `hydrated`       | Whether the saved decks are read back from the device    | Deck list, deck details, edit modal, Progress tab | **Global** (store), not saved                   |
| `filter`         | Chosen mastery chip                                      | Deck list                                         | Local                                           |
| `sort`           | Chosen sort chip                                         | Deck list                                         | Local                                           |
| `listWidth`      | Measured list width for the columns                      | Deck list                                         | Local                                           |
| `values`         | Text, choice and switch values of the form               | Deck form                                         | Local                                           |
| `submitted`      | Whether Save was pressed once (shows errors)             | Deck form                                         | Local                                           |
| `saving`         | Save in progress (blocks double taps)                    | Deck form                                         | Local                                           |
| `status`         | `'idle' \| 'loading' \| 'error' \| 'ready'` of the decks | Deck list, deck details, edit modal, Progress tab | Removed in Lab 11: replaced by `hydrated`       |
| `refreshing`     | Pull-to-refresh spinner                                  | Deck list                                         | Removed in Lab 11: no server to refresh from    |
| `attempt`        | Retry counter for loading                                | Deck list                                         | Removed: Try again calls the store's `load`     |
| `deck` (details) | Copy of one deck, re-read on focus                       | Deck details                                      | Removed: read from the store with `useDeck(id)` |

Only data that more than one screen needs is global. Everything else stays in the screen that uses it.

### Why one selector must not return a new object

`useDecksStore((s) => ({ decks: s.decks, hydrated: s.hydrated }))` builds a new object on every call, and Zustand compares the result with `===`, so it always looks changed and re-renders forever ("Maximum update depth exceeded"). Selecting one value per selector, or wrapping the selector in `useShallow` so the fields are compared one by one, fixes it.

### Why one selector must not return a new object

`useDecksStore((s) => ({ decks: s.decks, hydrated: s.hydrated }))` builds a new object on every call, and Zustand compares the result with `===`, so it always looks changed and re-renders forever ("Maximum update depth exceeded"). Selecting one value per selector, or wrapping the selector in `useShallow` so the fields are compared one by one, fixes it.

## Saved on the device

The decks are saved on the device with the Zustand `persist` middleware and AsyncStorage, under the key `flipit-decks`, so they are still there after the app is closed.

| State                              | Saved?  | Why                                                                       |
| ---------------------------------- | ------- | ------------------------------------------------------------------------- |
| `decks`                            | **Yes** | The user created, edited or deleted them and expects them after a restart |
| Totals and Progress numbers        | No      | Derived: calculated from `decks` on every render                          |
| Filtered and sorted list           | No      | Derived from `decks`, `filter` and `sort`                                 |
| `filter`, `sort`                   | No      | Only for the deck list screen while it is open                            |
| `listWidth`                        | No      | Measured again on every start                                             |
| Form values, `submitted`, `saving` | No      | Only for the form while it is open                                        |
| `hydrated`                         | No      | A flag for "saved decks are read back", always `false` at start           |

Nothing secret is stored: AsyncStorage is not encrypted, so passwords or tokens would never go here.
