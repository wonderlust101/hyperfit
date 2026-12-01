# Accessibility Requirements: HyperFit

The bar is **WCAG 2.2 AA**, plus a few **AAA** items chosen because HyperFit is used one-handed, mid-workout, on a phone. Every component is hand-built, so accessibility is entirely our responsibility. Automated checks (HF-78) back this up; they do not replace testing by hand with a keyboard and a screen reader.

## AAA items we hold ourselves to

- **Target size 44 × 44 px** (2.5.5) for every control, not the AA 24 px. The logging screen goes bigger where it can
- **7:1 contrast for body text and numbers on the logging screen** (1.4.6). Everything else meets AA (4.5:1 text, 3:1 large text and UI)
- **No timing a person must beat** (2.2.3): rest timers inform, they never act on their own
- **Animation from interactions can be turned off** (2.3.3): honour `prefers-reduced-motion`

## Perceivable

- [ ] Text meets 4.5:1 (3:1 for large text); UI parts and focus indicators meet 3:1 against neighbours
- [ ] Colour is never the only signal: set done, errors, the current tab, muscle-map intensity, chart series
- [ ] The muscle map has a text list of target and secondary muscles
- [ ] Every chart has a text alternative (summary plus the numbers)
- [ ] Content reflows at 320 CSS px with no horizontal scroll, and survives 200% text size and the text-spacing overrides (1.4.10, 1.4.12)
- [ ] Units are part of the accessible name or text ("60 kg", not "60")
- [ ] Decorative images have empty `alt`; the logo has a name

## Operable

- [ ] Everything works by keyboard, in a logical order, with no traps
- [ ] Focus is always visible and never hidden behind sticky bars, the tab bar or the workout bar (2.4.11, Focus Not Obscured)
- [ ] Dialogs trap focus while open, close on Escape, and return focus to what opened them
- [ ] Menus, tabs, combobox and the date picker follow the ARIA Authoring Practices keyboard patterns
- [ ] Anything done by dragging (reordering exercises in the routine builder) also has a single-pointer alternative, such as move up and move down buttons (2.5.7)
- [ ] Skip link to main content; each page has a unique `<title>`
- [ ] No auto-advancing content; the rest timer can be paused, extended and dismissed

## Understandable

- [ ] `lang="en-GB"` on the document
- [ ] Every input has a visible label; errors are announced and say how to fix them
- [ ] Destructive actions confirm; deleted workouts can be undone or are clearly final
- [ ] Sign-in does not require a cognitive test; allow password managers and paste (3.3.8)
- [ ] Data already entered in a flow is not asked for again (3.3.7, Redundant Entry)
- [ ] Help and navigation sit in the same place on every page (3.2.6)

## Robust

- [ ] Semantic HTML first; ARIA only where HTML has no element for the job
- [ ] Status messages (set saved, save failed, timer finished, toast) use a live region without moving focus (4.1.3)
- [ ] Custom controls expose name, role, value and state (`aria-pressed`, `aria-expanded`, `aria-selected`, `aria-current`)

## Testing by hand, per component and per screen

- Keyboard only, from load to done
- VoiceOver on iOS Safari (the main real-world case) and NVDA or Orca on desktop
- 200% zoom and 320 px width
- `prefers-reduced-motion` and forced colours / high contrast mode
