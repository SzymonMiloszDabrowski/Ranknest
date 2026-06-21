# RankNest — Copilot Instructions

Client-side SPA for creating and managing **rating lists** and **tier lists**. No backend — all data stored in IndexedDB via Dexie. No user accounts.

**Stack:** React 19 · TypeScript 6 · Vite 8 · Tailwind CSS v4 · Dexie v4 · @dnd-kit · Vitest

## Commands

```bash
yarn dev            # Dev server
yarn build          # tsc -b + vite build
yarn test           # Vitest watch
yarn test:run       # Vitest single run
yarn test:coverage  # Coverage report
```

## Path Aliases

`@/` → `src/`. Always use `@/` for imports within `src/`.

## Architecture

- **No router** — Conditional rendering: `App.tsx` shows `ListSelectorView` or `ListViewRouter` based on `currentListId` state
- **Home view** is lazy-loaded via `React.lazy()` + `Suspense`
- **Core state** in `useLists()` hook; global state via `ThemeContext` and `TranslationContext`
- **Discriminated union** — `AnyList = RatingList | TierList`; always check `list.type` to narrow
- **Database** — All persistence through `src/lib/database.ts`: `loadLists`, `saveLists`, `saveList`, `deleteListById`
- **Debounced sync** — List state changes saved to IndexedDB after 500 ms debounce
- **Tier list extras** — presentation mode, fullscreen support and PNG screenshot export are handled in `src/views/list-views/TierListView.tsx`

## Conventions

### Translations
Never hardcode user-visible strings. Use the `useTranslation()` hook:
```tsx
const { t } = useTranslation()
// t.form.labels.name · t.common.actions.save
```
When adding new text, add the key to **all 8** language files in `src/constants/translations/` (pl, en, es, de, fr, it, pt, ua).
When accessing deep translation paths in hooks or helpers, use a safe fallback because tests may provide partial translation mocks.

### Styling
- Tailwind v4 utility classes
- Style constants from `@/ui/styles.ts`: `BORDERS`, `TEXT`, `BG`, `GLASS`, `TRANSITION`, `SCALE`, `FOCUS_RING`
- Glassmorphism: `.glass` and `.glass-strong` utility classes from `src/index.css`
- Theme backgrounds are defined in `src/constants/theme.ts` as 3 dark and 3 light variants

### Dialogs
Dialogs use an imperative ref API (`DialogHandle`):
```tsx
const ref = useRef<DialogHandle>(null)
ref.current?.open()
ref.current?.close()
```

### Forms & Validation
- `useValidation()` — field-level validation with translated error messages
- `useError()` — global async errors, auto-dismissed after 5 s
- Show field errors with `<ErrorMessage />`

## Key Types (`@/types`)

```typescript
type AnyList = RatingList | TierList           // discriminated by list.type
type TierId  = 'S' | 'A' | 'B' | 'C' | 'D' | 'E' | 'F'
// RatingItem: { id, name, rating: 0–10, createdAt }
// TierItem:   { id, name, tier: TierId, priority, createdAt, image? }
```

## Testing

- Vitest + `@testing-library/react` + `jsdom`
- Test files live next to the code as `*.test.ts` or `*.test.tsx`
- Shared test setup lives in `src/tests/setup.ts`
- Mock hooks in tests:
```tsx
vi.mock('@/hooks/useTheme')
vi.mock('@/hooks/useTranslation')
```

## Documentation

AI-optimized docs (`llms.txt`) for the main libraries:

| Library | URL |
|---------|-----|
| React 19 | https://react.dev/llms.txt |
| Vite 8 | https://vite.dev/llms.txt |
| Dexie 4 | https://dexie.org/llms.txt |
| Vitest 4 | https://vitest.dev/llms.txt |
| Vite PWA 1 | https://vite-pwa-org.netlify.app/llms.txt |

TypeScript, ESLint, Tailwind CSS and @dnd-kit do not publish `llms.txt` yet.
