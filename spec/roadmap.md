# Roadmap: after the MVP, and what is left out

Do not build anything on this page while MVP tickets remain, unless the user asks.

## After the MVP, planned (`post-mvp`, Medium priority)

- **HF-48** Custom exercises. The exercise schema already leaves room for an exercise owned by one person
- **HF-69** Personal records, worked out from sets the MVP already stores, with a notice when one is beaten
- **HF-70** A progress chart for each exercise, drawn from stored sets
- **HF-87** The case study: before and after, decisions, trade-offs and measured results. Written once the MVP is live

Design the MVP so these need no data re-entry: keep every set, with its exercise and timestamp.

## Future ideas, not commitments (`post-mvp` + `future`, Low priority)

- **HF-37** Sign in with Google or GitHub
- **HF-42** Import and export
- **HF-88** Plan workouts on a calendar
- **HF-89** Workout reminders
- **HF-90** Installable app (PWA)
- **HF-91** Offline workout logging

Avoid choices that would close these off cheaply (e.g. keep auth providers pluggable in Better Auth), but write no code for them.

## Considered and left out

Do not build, suggest or scaffold these:

- Nutrition and calorie intake
- Social features, sharing, public profiles
- An AI coach
- Wearables and heart rate
- Trainer and client mode
- Passwordless sign-in
- An admin role or admin screens
- Product analytics
- Automated CI quality gates: dependency and secret scanning, Lighthouse and bundle-size budgets
