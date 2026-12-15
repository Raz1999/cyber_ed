# Cyber_Ed — Scam-Awareness Game for Seniors

**Live demo:** https://raz1999.github.io/cyber_ed/

Cyber_Ed is a gamified, Hebrew-language app that teaches older adults (60+) to recognize and avoid digital scams. Instead of reading warnings, players practice on realistic simulations of the messages and calls that scammers actually use.

## Features

- **15 interactive scenarios** based on common Israeli scams: fake parcel-delivery SMS, "Microsoft support" calls, bank-app update messages, National Insurance refunds, lottery wins and more.
- **Two game engines:**
  - *Hotspot* — tap the part of the message that gives the scam away.
  - *Multiple choice* — choose the safest response to a situation.
- Instant feedback that explains *why* something is suspicious.
- Progress tracking, level unlocking and a completion certificate.
- Full Hebrew / RTL interface, designed for large, readable text.

## Tech stack

- React Native + Expo (web export), TypeScript
- NativeWind (Tailwind CSS for React Native)
- React Navigation
- Jest + React Native Testing Library
- GitHub Actions → GitHub Pages deployment

## Project structure

| Path | Contents |
|------|----------|
| `src/data/levels/levels.json` | All scenarios (content is data-driven, so adding a level needs no code) |
| `src/features/simulations/` | Simulation screen, engine registry and the Hotspot / Multiple-choice engines |
| `src/screens/` | App screens (home screen and completion certificate) |
| `src/components/` | Reusable UI: level cards, progress bar, feedback overlay |
| `src/hooks/useGameState.ts` | Game progress and unlocking logic |
| `__tests__/` | Unit and component tests |
| `docs/superpowers/` | Design specs and implementation plans |

## Running locally

```bash
npm install
npm run web     # run in the browser
npm test        # run tests
```
