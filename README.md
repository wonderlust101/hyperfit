# HyperFit

A mobile-first web app for logging strength training: build or copy a routine, log each set as you train, rest on a timer, and watch your history and progress build up.

This is a rebuild of a CMPT 315 school project, whose original lives on the `v0-school` tag. The full README, architecture and decision records come in HF-85.

## Running it

Everything runs in Docker, so all you need is Docker with Compose.

```sh
docker compose watch                    # web on :3000, API on :4000, Postgres on :5433
docker compose run --build --rm test    # every test, against a real Postgres
```

Change the host ports in a root `.env` (see `.env.example`). Lint, format and type checks run from the root with Bun 1.4.5: `bun install`, then `bun run lint`, `format`, `typecheck` or `build`.
