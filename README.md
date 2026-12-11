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

## Run the API

Instructions follow in a later change (HWA-13).

## License

This project is licensed under the [GNU GENERAL PUBLIC LICENSE](LICENSE).
