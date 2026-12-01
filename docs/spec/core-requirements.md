# Core Requirements: the MVP

Everything here is labelled `mvp` on the HF board. Each line gives the ticket's goal and what is already decided. Open questions live on the ticket under "To decide when refining", and **the ticket wins** if this file is out of date.

Start points (blocked by nothing): HF-15, HF-16, HF-23, HF-31, HF-43, HF-73.

---

## HF-1 Foundations & delivery

- **HF-15** Retire the leaked credentials and scrub history. Rotate, rewrite history to purge the secret files, tag the school version, then replace `main`. Delete the Atlas cluster
- **HF-16** Settle the open stack choices so later tickets can name their tools
- **HF-17** Monorepo with a running Next.js app and Express API, sharing types and tooling, started with one command. Bun workspaces, no Turborepo
- **HF-18** Neon Postgres through Drizzle; every schema change is a reviewed migration. New schema and seeds; a Neon branch per PR
- **HF-19** API foundations: one shape every feature follows for validation, rules, errors and the contract. Zod per route → OpenAPI → typed client; every endpoint with personal data checks who is asking
- **HF-20** Web app foundations: one way of fetching, changing and caching data. Server Components read, Server Actions write, only through the typed client
- **HF-21** PR checks: lint, type checks, tests and a build on every PR; coverage thresholds enforced; nothing merges red
- **HF-22** Deployment: Vercel preview + Railway PR environment + Neon branch per PR; merging to `main` migrates and deploys both apps

## HF-2 Design system & app shell

- **HF-23** Evolve the brand and record a visual direction. Keep the logo, Bebas Neue, Montserrat and the blue accent
- **HF-24** Design tokens and CSS foundations. CSS Modules with nesting, cascade layers and custom properties
- **HF-25** Core components: buttons, form controls and feedback
- **HF-26** Overlays: dialog, menu, popover, toast. Must work by keyboard, screen reader and thumb on a small screen
- **HF-27** Pickers: combobox, tabs, date picker. Used by the exercise picker, history calendar and routine builder
- **HF-28** App shell and navigation: every main area one tap away on a phone; a workout in progress reachable from every screen
- **HF-29** Loading, empty and error states everywhere; a failed set save is visible and recoverable
- **HF-30** Accessibility baseline (see `docs/guidance/accessibility.md`)

## HF-3 Accounts & sign-in

- **HF-31** Account emails (verification, reset). Better Auth decides when; the API sends
- **HF-32** Sign up and verify my email. Better Auth in the API, users in our own database, passwords hashed and never leave the server
- **HF-33** Log in, stay signed in, log out. Database sessions; signed-in pages protected on the server
- **HF-34** Reset a forgotten password through an emailed link
- **HF-35** Try the demo: one button signs a visitor into a shared, pre-seeded account. The most-travelled way in
- **HF-36** Seed the demo account with weeks of believable training and reset it on a schedule

## HF-4 Settings & profile

- **HF-38** First-run setup: set up in under a minute, never land in an empty app
- **HF-39** Profile settings: see and change the details we hold
- **HF-40** Units and display: kg or lb per user, stored canonically, converted for display everywhere
- **HF-41** Security and account deletion: change password and email, sign out other devices, delete everything. The demo account cannot change its credentials or delete itself

## HF-5 Exercise library

- **HF-43** Clean the exercise data: keep names and attributes of the 993 distinct exercises (stored twice in the old export), rewrite descriptions, drop hotlinked images. Cleaned data lives in the repo
- **HF-44** Exercise schema and seed pipeline, rebuilt with one command; room for exercises owned by one person later
- **HF-45** Browse, search and filter by name, muscle or equipment. Server-side; the same search powers every exercise picker
- **HF-46** Exercise details: what it trains and how to do it, with the muscle map
- **HF-47** Muscle map: SVG body diagram highlighting target and secondary muscles, generated from data. Reused for routines, summaries and the muscle-group split

## HF-6 Routines

- **HF-49** My routines: create, edit, duplicate, delete, start a workout from one. Owned by one person, never shared
- **HF-50** Routine builder on a phone: pick, order, set targets. Planned sets (weight and reps, or duration), not countdowns
- **HF-51** Write a small set of sound, original premade routines, seeded from the repo
- **HF-52** Browse premade routines, copy one as my own, or start a workout from one

## HF-7 Workout logging

- **HF-53** Workout data model and API: workout → ordered exercises → sets; weight in a canonical unit; safe to write mid-workout and fast to report on
- **HF-54** Start a workout in a couple of taps: from my routine, a premade one, or empty
- **HF-55** Log sets as I train: a second or two per set, one hand, saved to the server with an optimistic interface
- **HF-56** Rest timer that stays right when the phone locks or the tab is in the background
- **HF-57** Resume a workout in progress, on any device, from any screen
- **HF-58** Finish and see a summary built from logged sets, with the muscle map

## HF-8 Workout history

- **HF-59** History list, newest first
- **HF-60** History calendar (hand-built grid); open any day
- **HF-61** Workout details: every set, plus the muscle map
- **HF-62** Edit or delete a past workout; stats follow every edit

## HF-9 Dashboard & insights

- **HF-63** Stats queries and caching: owned by the API, correct, measured
- **HF-64** Chart components: on-brand, readable on a phone, with a text alternative
- **HF-65** Dashboard home: what to do next and how the week is going, from real data only
- **HF-66** Volume and frequency: weekly volume and sessions per week
- **HF-67** Muscle-group split, shaded on the muscle map
- **HF-68** Streak and weekly goal

## HF-10 Body metrics

- **HF-71** Log body weight in seconds, in the user's unit, with a trend
- **HF-72** Log body measurements, each with a trend

## HF-11 Quality & testing

- **HF-73** Test strategy and definition of done
- **HF-74** API integration tests against a real Postgres, including who may call each endpoint
- **HF-75** Component tests and a component workshop; every component in every state
- **HF-76** Playwright end-to-end tests of the critical flows against the preview environment
- **HF-77** Visual regression tests
- **HF-78** Automated accessibility checks (backing up, not replacing, checks by hand)

## HF-12 Production readiness

- **HF-79** Error tracking on both apps, with source maps and alerts
- **HF-80** Redis-backed rate limits on sign-in and writes; protect the demo account
- **HF-81** Structured logs, request IDs, health endpoints, uptime monitoring
- **HF-82** Security hardening against the common attacks
- **HF-83** Measured performance pass: Core Web Vitals, caching, efficient queries, on a mid-range phone

## HF-13 Public pages & portfolio

- **HF-84** Landing page: understand HyperFit in seconds, demo in one click
- **HF-85** README with screenshots, architecture diagram, setup and decision records; credits the CMPT 315 team
- **HF-86** Published API reference generated from the OpenAPI document
