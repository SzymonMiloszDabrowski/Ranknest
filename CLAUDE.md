# RankNest

Client-side SPA for creating and managing **rating lists** and **tier lists**. No backend — all data stored in IndexedDB via Dexie. No user accounts.

**Stack:** React 19 · TypeScript 6 · Vite 8 · Tailwind CSS v4 · Dexie v4 · @dnd-kit · Vitest

## Quick Start

```bash
yarn install        # Install dependencies
yarn dev            # Dev server (localhost:5173)
yarn build          # TypeScript check + production build
yarn test:run       # Run tests once
yarn test:coverage  # Coverage report
```

## Project Structure

```
src/
  App.tsx                         # Root — conditional rendering, no router
  components/                     # Feature components
    dialogs/                      # Create/Edit/Delete dialogs
    rating-list/                  # Rating list items and dialogs
    tier-list/                    # Tier DnD container, dialogs, presentation pieces
  constants/
    translations/                 # 8 language files: pl, en, es, de, fr, it, pt, ua
  contexts/                       # ThemeContext, TranslationContext
  hooks/                          # useLists, useTheme, useTranslation, useValidation, useError, useItemsFilter, useDialog
  lib/database.ts                 # All Dexie DB operations
  tests/                          # Vitest setup
  types/                          # lists.ts, common.ts
  ui/                             # Primitive components: Button, Dialog, Input, Select…
    styles.ts                     # BORDERS, TEXT, BG, GLASS, TRANSITION, SCALE, FOCUS_RING constants
  views/                          # ListSelectorView, ListViewRouter, list-views/
  utils/                          # validation.ts, imageCompression.ts, cookies.ts
```

## Architecture

- **No router** — `App.tsx` does conditional rendering: `ListSelectorView` (home) or `ListViewRouter` (open list) based on `currentListId`
- **Home view is lazy-loaded** — `ListSelectorView` uses `React.lazy()` + `Suspense`
- **Core state** in `useLists()` hook; global state via contexts
- **Discriminated union** — `type AnyList = RatingList | TierList` — always narrow via `list.type`
- **All DB access** through `src/lib/database.ts` helper functions
- **Debounced persistence** — list changes saved to IndexedDB after 500 ms
- **Tier list extras** — presentation mode, fullscreen support, and PNG screenshot export live in `views/list-views/TierListView.tsx`

## Key Conventions

### NEVER hardcode user-visible strings
Always use `useTranslation()`:
```tsx
const { t } = useTranslation()
<button>{t.common.actions.save}</button>
```
When adding new visible text, add the key to all 8 files in `src/constants/translations/`.
When reading deeply nested translation keys in hooks or helpers, prefer a safe fallback instead of assuming the full tree exists. Tests often use partial mocks.

### Path alias
`@/` maps to `src/`. All intra-src imports must use `@/`.

### Styling
- Tailwind v4 utility classes
- Use named constants from `@/ui/styles.ts` instead of bare class strings for shared tokens
- Glassmorphism: `className="glass"` or `className="glass-strong"`
- Background choices are defined in `src/constants/theme.ts` as 3 dark and 3 light options

### Dialogs (imperative ref API)
```tsx
const ref = useRef<DialogHandle>(null)
ref.current?.open()
ref.current?.close()
```

### Forms & Validation
- `useValidation()` — field-level validation, translated error messages
- `useError()` — global errors with 5 s auto-dismiss
- Render errors via `<ErrorMessage />`

## Types

```typescript
// src/types/lists.ts
type AnyList        = RatingList | TierList                    // list.type narrows
type TierId         = 'S' | 'A' | 'B' | 'C' | 'D' | 'E' | 'F'
type RatingItem     = { id: number; name: string; rating: number; createdAt: number }
type TierItem       = { id: number; name: string; tier: TierId; priority: number;
                        createdAt: number; image?: string }

// src/types/common.ts
type Theme          = 'light' | 'dark'
type Language       = 'pl' | 'en' | 'es' | 'de' | 'fr' | 'it' | 'pt' | 'ua'
type SortBy         = 'rating-asc' | 'rating-desc' | 'created-at-asc' | 'created-at-desc' | 'name-az' | 'name-za'
```

## Testing

```tsx
// Vitest + @testing-library/react + jsdom
// Mock context hooks:
vi.mock('@/hooks/useTheme')
vi.mock('@/hooks/useTranslation')

// Tests live next to components/hooks; shared setup is in src/tests/setup.ts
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

TypeScript, ESLint, Tailwind CSS and @dnd-kit do not publish `llms.txt` yet — use their regular docs.
