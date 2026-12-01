# Technical Requirements

These were settled in the planning interview and in HF-16, and are not up for debate unless the user reopens them.

## Stack

| Part             | Choice                                                                                                                                                                   |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Language         | TypeScript 7 (the native compiler) everywhere                                                                                                                            |
| Repository       | One Bun-workspaces monorepo, no Turborepo. Bun installs and runs scripts; **Node is the runtime**                                                                        |
| Interface        | Next.js 16 (App Router) with Cache Components and the React Compiler on, hosted on Vercel                                                                                |
| API              | Express 5 on Node, hosted on Railway                                                                                                                                     |
| Database         | Postgres on Neon                                                                                                                                                         |
| Data access      | Drizzle, with migrations                                                                                                                                                 |
| Auth             | Better Auth mounted inside the API; users and sessions in our own database; email + password only                                                                        |
| Contract         | REST. Zod 4 schemas per route → OpenAPI document built with `@asteasolutions/zod-to-openapi` → types from `openapi-typescript` → `openapi-fetch` as the web app's client |
| Dates and times  | Temporal, built into Node 26; polyfilled in the web app until every target browser ships it                                                                              |
| Client state     | Server Components and Server Actions first. Zustand holds the workout in progress on the client                                                                          |
| Styling          | Plain CSS Modules with nesting, cascade layers and custom properties. No Tailwind, no Sass                                                                               |
| Components       | All hand-built, including keyboard behaviour and accessibility. No headless library, no shadcn                                                                           |
| Charts           | Open: hand-built SVG or a library, settled in HF-64                                                                                                                      |
| Lint and format  | ESLint (typescript-eslint, Next.js rules, jsx-a11y) and Prettier                                                                                                         |
| Email            | Resend                                                                                                                                                                   |
| Rate limiting    | Redis-backed, on Upstash                                                                                                                                                 |
| Security headers | helmet on the API                                                                                                                                                        |
| Error tracking   | Sentry                                                                                                                                                                   |
| Logging          | Pino                                                                                                                                                                     |

## Versions

Pinned exactly; bump them on purpose, in their own PR.

| Tool       | Version              | Pinned in                                                                                  |
| ---------- | -------------------- | ------------------------------------------------------------------------------------------ |
| Node       | 26.14.0 (LTS)        | `.nvmrc` and `engines.node`                                                                |
| Bun        | 1.4.5                | `packageManager` in the root `package.json`                                                |
| Next.js    | 16.4.6               | `apps/web/package.json`                                                                    |
| TypeScript | 7.0.2                | root `package.json`, as `@typescript/native` (6.0.2 under the `typescript` name for tools) |
| Zod        | 4.6.7                | `packages/contracts/package.json`                                                          |
| Postgres   | 18.7                 | `compose.yaml` locally; Neon project set to Postgres 18                                    |
| Drizzle    | 0.45.4 (kit 0.31.11) | `packages/db/package.json`                                                                 |
| pg         | 8.23.1               | `packages/db/package.json`                                                                 |

CI, Vercel and Railway read the same files, so local, CI and production run the same versions.

TypeScript 7 ships no API yet, so `typescript-eslint` and Next's build check cannot use it. Following the TypeScript team's advice, the root installs 7.0.2 under the alias `@typescript/native` (which provides `tsc`) and `@typescript/typescript6` under the name `typescript`. Drop the alias once typescript-eslint supports TS 7.

## Repository layout

Settled in HF-17.

| Package               | Path                 | Holds                                                   |
| --------------------- | -------------------- | ------------------------------------------------------- |
| `@hyperfit/web`       | `apps/web`           | The Next.js app                                         |
| `@hyperfit/api`       | `apps/api`           | The Express API                                         |
| `@hyperfit/db`        | `packages/db`        | Drizzle schema, migrations and seeds (created in HF-18) |
| `@hyperfit/contracts` | `packages/contracts` | Zod schemas shared by both apps                         |
| `@hyperfit/config`    | `packages/config`    | Shared `tsconfig` bases                                 |

- **One command:** `bun run dev` starts both apps; `lint`, `format`, `typecheck`, `test` and `build` run from the root too
- **TypeScript:** `strict`, plus `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`, `noImplicitOverride` and `verbatimModuleSyntax`
- **API on Node:** no build step. Node 26 strips types natively (`node --watch src/server.ts` in development, `node src/server.ts` in production), so the API uses erasable syntax only (no enums or namespaces) and imports with `.ts` extensions. `tsc` only type-checks
- **Workspace packages** export their TypeScript source directly; nothing is pre-built
- **Environment:** each app checks its variables with a Zod schema at start-up and refuses to start if any are wrong. The API loads `.env` with Node's `--env-file-if-exists`; Next.js loads its own and checks it in `instrumentation.ts`
- **Path aliases:** in the apps, `@/…` maps to the app's own `src/`. TypeScript and Next.js read it from `tsconfig` `paths`; Node only accepts `imports` keys starting with `#`, so Node entry points load a resolve hook with `--import @hyperfit/config/alias`. Shared packages (`packages/*`) use relative imports: TypeScript and Next.js apply the importing app's `paths` to them, so `@/` there would point at the app's `src/`
- **Lint and format:** one ESLint flat config and one Prettier config at the root; Next.js and jsx-a11y rules apply to `apps/web` only
- **Pre-commit hooks:** none. CI is the gate
- **Dependencies** are pinned exactly (`bunfig.toml`)

## Local development

Settled in HF-18: **everything is run and tested locally in Docker**, the web app, the API and Postgres alike. A change is not done until it works in the containers.

- `docker compose watch` starts Postgres, runs the migrations, then starts the API and the web app with live reload
- `docker compose run --build --rm test` migrates a separate `hyperfit_test` database and runs every test against it
- Host ports default to 3000 (web), 4000 (API) and 5433 (Postgres); change them in a root `.env` (see `.env.example`)
- `docker/dev.Dockerfile` is for local work only. Production images come with HF-22
- The web container gets no database URL

## Database

Settled in HF-18.

- **Hosting:** Neon, Postgres 18, region `aws-us-west-2`. Railway (`us-west2`) and Vercel functions (`pdx1`/`sfo1`) sit in the same region (HF-22)
- **Driver:** `pg` (node-postgres) Pool through `drizzle-orm/node-postgres`, because the API is a long-running server. The pool logs and survives Neon closing idle connections
- **Connections:** the API uses Neon's pooled URL (`DATABASE_URL`); migrations use the direct one (`DATABASE_URL_DIRECT`) and refuse a `-pooler` host. Neon URLs use `sslmode=verify-full`
- **Migrations:** `bun run --cwd packages/db generate` writes SQL into `packages/db/migrations`, which is committed and reviewed. Forward-only; `drizzle-kit push` is never used. The baseline migration stops on anything older than Postgres 18
- **Conventions:** plural snake_case table names (Drizzle `casing: 'snake_case'`), `uuid` primary keys defaulting to `uuidv7()`, `timestamptz` for every time
- **Seeds:** `runSeeds` runs every seed in one transaction, in a fixed order: reference data (HF-44), premade routines, then the demo account. Every seed must be safe to run again
- **Start-up:** the API refuses to start if the database is unreachable

### Restoring the database

Neon keeps history for the length of the plan's restore window, so there is no separate backup job.

1. In the Neon console, open the project and choose **Restore** on the `production` branch
2. Pick the time just before the problem, and restore to a **new branch** first
3. Check the data on that branch (`psql` with its direct URL)
4. When it is right, restore `production` itself to that time; Neon keeps the pre-restore state as a backup branch
5. Record what happened and why on the board

## Architecture

- The browser talks only to the Next.js app
- Server Components read from the API; Server Actions send changes to it
- **The API is the only part that touches the database.** It holds every business rule and checks who is asking on every endpoint
- The web app holds no business rules and never imports the database package
- The two apps agree through the OpenAPI document; the typed client is the only way the web app calls the API

## Data rules

- Nothing is migrated from MongoDB. New schema, new seeds
- Every schema change is a reviewed Drizzle migration
- Weights are stored once in a canonical unit and converted for display (canonical unit decided in HF-40 / HF-53)
- A set records weight and reps, or a duration, depending on the exercise
- Every set is saved as it is logged; a workout in progress lives on the server, not in browser storage
- Exercises and premade routines are seeded from files in the repository; there is no admin screen
- The demo account is shared, pre-seeded, resets on a schedule, and cannot change its credentials or delete itself

## Testing

Exhaustive, and tests ship with the feature in the same PR. Definition of done is set in HF-73.

| Layer             | Tool / rule                                                                                                      |
| ----------------- | ---------------------------------------------------------------------------------------------------------------- |
| Unit              | Pure logic: unit conversion, stats, validation                                                                   |
| API integration   | Real endpoints against a real Postgres, never a mock. Every personal-data endpoint is tested for who may call it |
| Component         | Every hand-built component in every state, including keyboard and screen-reader behaviour                        |
| End-to-end        | Playwright over the critical flows, run against the PR preview                                                   |
| Visual regression | Catches look changes in the PR                                                                                   |
| Accessibility     | Automated checks in the suite, backed by checks by hand                                                          |
| Coverage          | Thresholds enforced in CI                                                                                        |

## Delivery

- GitHub Actions on every PR: lint, type checks, tests, build. Nothing merges red
- Every PR gets a Vercel preview, a Railway PR environment and a Neon database branch
- Merging to `main` runs migrations and deploys both apps
- Considered and left out: dependency and secret scanning, Lighthouse and bundle-size budgets, commit-message rules

## Production

- Error tracking on both apps, with source maps and alerts
- Rate limits on sign-in and writes
- Structured logs with request IDs, health endpoints, uptime monitoring
- Security hardening; secrets stay on the server and out of git
- A measured performance pass by hand (Core Web Vitals on a mid-range phone, query timings)
- Considered and left out: product analytics, real-visitor monitoring, automated performance budgets
