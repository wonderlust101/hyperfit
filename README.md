# HyperFit

HyperFit is a workout tracker: browse exercises, build routines and run timed workout sessions. It started as a CMPT 315 group project (Vite + React, Express and MongoDB) and is being refactored, one small step at a time, into a portfolio piece.

## Credits

The original version was built by the CMPT 315 team in [Fishington/CMPT315_Gym](https://github.com/Fishington/CMPT315_Gym). The school version is tagged `v0-school` in this repository.

## Getting started

Requires Node 26 (see `.nvmrc`) and npm.

```sh
git clone https://github.com/wonderlust101/hyperfit.git
cd hyperfit
npm install
cp .env.example .env
npm run dev
```

The web app runs at http://localhost:5173. It needs the API and a MongoDB database; see "Run the API" below.

| Variable       | Used by | Default                 |
| -------------- | ------- | ----------------------- |
| `MONGODB_URI`  | API     | none (required)         |
| `MONGODB_DB`   | API     | `Gym_App`               |
| `PORT`         | API     | `3000`                  |
| `VITE_API_URL` | web     | `http://localhost:3000` |

## Code style

ESLint Stylistic formats JavaScript and Prettier formats everything else (CSS, JSON, Markdown, YAML), the same setup as Frontpage.

```sh
npm run lint          # lint, including layout
npm run format        # fix formatting
npm run format:check  # what CI runs
git config blame.ignoreRevsFile .git-blame-ignore-revs  # once per clone: blame skips the big reformat
```

## Run the API

The API needs a MongoDB **replica set** (its routes use transactions). With one running locally (for example the Docker stack's `mongo`), start it with:

```sh
cp .env.example .env   # once; MONGODB_URI points at localhost:27017
npm run api            # node --watch server/server.cjs
```

It exits with code 1 and a message if `MONGODB_URI` is missing or the database can't be reached.

## Tests

```sh
npm test          # client (jsdom) and API tests; no database or Docker needed
npm run test:watch
```

The API tests start an in-memory MongoDB replica set (mongodb-memory-server), which downloads a `mongod` binary on the first run. On Linux distributions without an official MongoDB build (such as Arch), set:

```sh
export MONGOMS_DISTRO=ubuntu-24.04
```

## License

This project is licensed under the [GNU GENERAL PUBLIC LICENSE](LICENSE).
