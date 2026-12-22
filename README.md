# @groooh/react-native-webify — Bare React Native CLI Starter Boilerplate

A clean, minimal **Bare React Native CLI (`0.89.1`) + React Web (Vite)** starter configured with a single-source-of-truth theme:

- **Font:** `Parkinsans`
- **Primary Color:** `#e3ff00`
- **Border Radius:** `0` across all tokens

## Setup

```bash
npm install
npm --prefix web install
```

### Run on Mobile (Android / iOS)
1. Drop `Parkinsans-*.ttf` into `assets/fonts/` and run `npx react-native-asset`.
2. Start Metro & run:
```bash
npm run android
# or
npm run ios
```

### Compile & Run on Web (0 KB Webify Runtime)
```bash
npm run web:dev
```
This runs `npx webify build -i ./src/components -o ./web/src/generated` and starts Vite on `http://localhost:5173`.
