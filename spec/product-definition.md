# Product Definition: HyperFit

## What

HyperFit is a **set logger with timers**, a mobile-first web app for strength training. A person builds a routine or copies a premade one, logs each set as they train, rests on a timer between sets, and sees their history and progress build up from what they logged.

- Strength exercises record weight and reps
- Planks, stretches and cardio record time
- Every set is saved to the server as it is logged, so a workout survives a closed tab and can be resumed on another device

It replaces the school version's timed routine player.

## Who

There is one kind of user. No admin, trainer or public profiles.

- **The recruiter** who has two minutes. Presses "Try the demo", lands in a lived-in account with weeks of believable training, and should understand the product and the craft behind it before they leave
- **The author**, who trains with it. Needs to log a set in a second or two, one-handed, between sets at the gym, and trust that it was saved

## Why

The school version never reached an MVP. It was written to learn React and Express, before standard practice, performance or stability were a concern (it even stored plaintext passwords compared in the browser).

The rebuild keeps the idea and the brand and replaces everything else. It exists to show four things:

1. **Sound architecture**: a clean split between interface and API, one contract between them, a real relational model
2. **Product polish**: every loading, empty and error state considered; a logging flow that feels instant
3. **Engineering rigour**: exhaustive tests, PR checks, preview environments, decision records
4. **Performance**: fast on a mid-range phone, with measured numbers to prove it

## Principles

- Quality over speed. There is no deadline
- Hands-on over convenient: components, styling and accessibility are built by hand to show the fundamentals
- The logging screen is the heart of the product; everything else supports it
- Units are the person's choice (kg or lb), stored once in a canonical unit
- Nothing from the old MongoDB data carries over except the exercise names and attributes
