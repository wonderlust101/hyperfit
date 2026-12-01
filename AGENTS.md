# AGENTS.md — HyperFit

HyperFit is a mobile-first web app for logging strength training: build or copy a routine, log each set as you train, rest on a timer, and watch history and progress build up. It began as a CMPT 315 school project and is being rebuilt solo as a portfolio piece meant to show **architecture, product polish, engineering rigour and performance**. There is no deadline: quality over speed.

You are the **builder**. Implement tickets end to end, including tests, and hand them over as a pull request for review.

## Where things live

| Source                                                                                | Contents                                                                                        |
| ------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| [Jira board HF](https://sergeiborja.atlassian.net/jira/software/projects/HF/boards/4) | The work: 14 epics, one ticket per feature or task. **Jira wins** if it disagrees with the repo |
| [Confluence brief](https://sergeiborja.atlassian.net/wiki/spaces/HGT/overview)        | Every decision made before the first ticket, and why                                            |
| `docs/spec/product-definition.md`                                                     | What, who, why                                                                                  |
| `docs/spec/core-requirements.md`                                                      | The MVP by epic, with each ticket's goal and what is already decided                            |
| `docs/spec/technical-requirements.md`                                                 | Stack, architecture, data rules, testing, delivery, production                                  |
| `docs/guidance/brand-kit.md`                                                          | The brand as it stands today (provisional until HF-23)                                          |
| `docs/guidance/patterns.md`                                                           | UI and UX do's and don'ts                                                                       |
| `docs/guidance/accessibility.md`                                                      | WCAG 2.2 AA plus the AAA items we hold ourselves to                                             |

Jira: site `sergeiborja.atlassian.net`, cloudId `98fd60c2-72fd-455f-835d-afeb39bdaed8`, project `HF`.

## The repository

`development` is the working branch: every push and every PR goes there, never straight to `main`. `main` holds the school version (tagged `v0-school`) until the rebuild is promoted from `development`. The target layout is a Bun-workspaces monorepo:

```
apps/web        Next.js (App Router), on Vercel
apps/api        Express 5 + Better Auth, on Railway
packages/db     Drizzle schema, migrations, seeds
packages/contracts  Zod schemas → OpenAPI → typed client
packages/config Shared TS, lint and test config
```

Package names, scripts and conventions are in the "Repository layout" section of `docs/spec/technical-requirements.md` (HF-17). The school version (`src/`, `server/`, Vite, Redux, SCSS, MongoDB) is no longer on `development`; it lives on the `v0-school` tag and is **reference only** (`git show v0-school:<path>`): read it to answer "how does HyperFit do it today?", never extend, fix or port it.

**Never print, quote or copy `server/config.env` or `server/Data/users_export.json`.** They hold a leaked credential and plaintext passwords (HF-15).

## Ticket workflow

1. Pick one HF ticket. Check its "is blocked by" links: if a blocker is not Done, stop and say so
2. If the ticket is labelled `decision-needed`, or a "To decide when refining" question has no suggested default, ask the user before building. Where there is a suggested default, propose it and wait for a yes
3. Move the ticket to **In Progress**
4. Branch from `development` as `HF-<n>-<short-slug>` (e.g. `HF-24-design-tokens`), and open the PR against `development`
5. Build it, with the tests that ticket needs (see the testing rules in `docs/spec/technical-requirements.md`)
6. Commit messages and the PR title start with the key: `HF-24: Add design tokens`
7. Open a draft PR, link it on the ticket, and comment on the ticket with any decision made along the way
8. Move the ticket to **Done** only when the PR has merged
9. When a decision ticket closes, update the matching file in `docs/spec/` or `docs/guidance/` in the same PR

New tickets follow the house style on the Confluence brief: Goal, Already decided, How HyperFit does it today, To decide when refining; plain language, British spelling, no acceptance criteria or subtasks.

## Rules of the build

- **Do not re-open settled choices.** No Tailwind, Sass, shadcn/ui, Radix or other headless libraries, Hono, tRPC, or Next.js reading the database. The full stack, including the choices made in HF-16, is in `docs/spec/technical-requirements.md`
- **Do not build what was left out**: nutrition, social, AI coach, wearables, trainer mode, passwordless sign-in, admin role, analytics. Tickets labelled `post-mvp` wait until the MVP is done
- The API owns all data and all business rules, and checks who is asking on every endpoint. The web app only displays and sends
- Every UI component is hand-built, with its keyboard and screen-reader behaviour, and tested for it
- Mobile-first, one-handed use mid-workout is the design target
- Document significant design and product choices as decision records in the README (HF-85)
