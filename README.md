# HyperFit

A mobile-first web app for logging strength training: build or copy a routine, log each set as you train, rest on a timer, and watch your history and progress build up.

This is a rebuild of a CMPT 315 school project, whose original lives on the `v0-school` tag. The full README, architecture and decision records come in HF-85.

## Running it

Requires Node 26.14.0 (see `.nvmrc`) and Bun 1.4.5.

```sh
bun install
bun run dev   # web on http://localhost:3000, API on http://localhost:4000
```

Other scripts, all run from the root: `lint`, `format`, `typecheck`, `test`, `build`.
