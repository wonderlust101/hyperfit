# UI/UX Patterns: HyperFit

## Patterns to follow

### Logging a set (the screen that matters most)

- One set in a second or two, with one thumb: big steppers and number inputs, prefilled from the plan or the last set
- Optimistic: a logged set appears done at once, saves in the background, and shows a clear, retryable state if the save fails. Never lose a set silently
- Weight always shows in the user's unit, with the unit visible
- Timed exercises show a running duration, not weight and reps
- The rest timer starts itself after a set, is visible from anywhere in the workout, and is computed from a timestamp so it stays right after the phone locks
- A workout in progress is reachable from every screen (a persistent bar or button)

### Navigation

- Phone: a bottom tab bar for the main areas, each one tap away. Desktop: a sidebar
- The current area is always marked (`aria-current="page"` plus a visual cue that is not only colour)
- Destructive actions (delete workout, delete account) confirm in a dialog and say what will be lost

### Data and numbers

- Bebas Neue for big numbers on stat tiles; Montserrat for everything you read
- Relative dates for recent history ("Today", "Yesterday", "Tue") with the full date available
- Every chart has a text alternative: a summary sentence and the numbers in a table or list
- The muscle map always has a text list of the muscles it shows

### States

- Every screen has a designed loading state (skeleton that matches the layout), empty state (says what to do next, with the action) and error state (says what happened and how to retry)
- A new account never lands in an empty app: first-run setup and premade routines fill the gap
- The demo account shows a small, persistent note that it is shared and resets

### Forms

- Labels above inputs, always visible. No placeholder-only labels
- Validate on blur and on submit, not on every keystroke. Errors sit next to the field and are announced
- Use the right input mode (`inputmode="decimal"` for weight, `numeric` for reps)

## Patterns to avoid

- Hover-only affordances. Nothing important may depend on hover
- Tiny tap targets near each other, especially on the logging screen
- Spinners for whole pages when a skeleton would do
- Modals on top of modals
- Business rules in the web app (e.g. working out volume or streaks in a component). Ask the API
- Storing a workout in progress in `localStorage` as the source of truth
- Colour as the only signal (set done, error, muscle intensity, current tab)
- Charts with no numbers and no text alternative
- Copying the school version's layouts: it is reference for behaviour, not design
