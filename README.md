# RankNest

RankNest is a client-side app for building rating lists and tier lists. It runs entirely in the browser, stores data locally in IndexedDB via Dexie, and does not require an account or backend.

## Features

- Rating lists with 0-10 scores
- Tier lists with drag and drop between S-F tiers
- Custom tier names for tier lists
- Emoji list icons
- Pinning and archiving lists
- Search and sorting for items
- Presentation mode for tier lists
- PNG screenshot export for tier lists
- Light and dark themes with 6 selectable backgrounds
- 8 interface languages: Polish, English, Spanish, German, French, Italian, Portuguese, and Ukrainian
- Offline-first data storage and PWA install support

## Tech Stack

- React 19
- TypeScript 6
- Vite 8
- Tailwind CSS v4
- Dexie 4
- @dnd-kit
- Vitest + Testing Library

## Quick Start

```bash
yarn install
yarn dev
```

The dev server starts on http://localhost:5173.

## Available Scripts

```bash
yarn dev             # Start Vite dev server
yarn build           # TypeScript build + production bundle
yarn preview         # Preview production build
yarn test:run        # Run tests once
yarn test:coverage   # Run tests with coverage
yarn test:ui         # Open Vitest UI
yarn fix             # ESLint --fix + Prettier
```

## Deploy To Vercel

This project builds as a static Vite app.

- Build command: `yarn build`
- Output directory: `dist`
- Node runtime: use the default Vercel Node version compatible with Vite 8 and React 19
- If you deploy from a monorepo, set the Vercel Root Directory to this project folder before the first build

## Usage

1. Create a list and choose either rating or tier mode.
2. Add an emoji and a name.
3. Add items and edit them at any time.
4. For rating lists, score items from 0 to 10.
5. For tier lists, drag items between tiers, rename tiers if needed, and optionally open presentation mode or export a screenshot.
6. Pin or archive lists to keep the main view organized.

## Project Notes

- Data is persisted locally in IndexedDB.
- The app ships with multilingual UI translations stored in source control.
- The main application flow is a single-page interface without a router.

## Roadmap

- [ ] Import and export full lists as data files
- [ ] Sharing lists between users
- [ ] More tier customization options

## License

This project is licensed under the GNU Affero General Public License v3.0 (AGPL-3.0). See the LICENSE file for the full text.
