# LinkHub

A sleek, searchable hub for all your bookmarks, tools, and resources. Built with **Next.js 16**, **TypeScript**, and **Tailwind CSS v4**.

## Features

- **Fast search** — filter by title, URL, description, or tags in real time.
- **Multi-select tag filtering** — narrow results to exactly the categories you need.
- **Sort options** — newest, oldest, alphabetical, or by domain.
- **Pagination** — performant browsing even with hundreds of entries.
- **Graceful fallbacks** — every card looks polished even when only a URL is provided.
- **Copy and Open** — one-click actions on every card.
- **Responsive** — works on mobile, tablet, and desktop.
- **Accessible** — keyboard navigable with proper ARIA labels and focus rings.

## Getting Started

### Prerequisites

- Node.js 18+ (20+ recommended)
- npm, pnpm, or yarn

### Install and Run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

### Lint

```bash
npm run lint
```

## Adding / Editing Links

All link data lives in **`data/links.json`**. Each entry follows this schema:

```json
{
  "id": "unique-slug",
  "url": "https://example.com",
  "title": "Example",
  "description": "A short description",
  "tags": ["tools", "design"],
  "thumbnail": "https://...",
  "previewImages": ["...", "..."],
  "createdAt": "2025-12-01T00:00:00Z"
}
```

Only `id` and `url` are required. All other fields are optional — the UI adapts gracefully.

### Quick-add via CLI

A helper script scaffolds a new entry interactively:

```bash
node scripts/add-link.mjs
```

It prompts for each field (only URL is required) and appends the entry to `data/links.json`.

### Manual edit

Open `data/links.json` in any editor, add a new object to the array, and save. The dev server will hot-reload automatically.

## Project Structure

```
app/
  layout.tsx          Root layout, fonts, metadata
  page.tsx            Home page with hub browsing UI
  globals.css         Design tokens, theme, base styles
components/
  LinkHub.tsx         Main orchestrator (search/filter/sort/pagination)
  LinkCard.tsx        Individual link card
  SearchBar.tsx       Search input
  TagFilter.tsx       Multi-select tag pills
  SortSelect.tsx      Sort dropdown
  Pagination.tsx      Page navigation
  CopyButton.tsx      Copy-to-clipboard button
  EmptyState.tsx      Empty / no-results state
data/
  links.json          All link entries (content store)
lib/
  links.ts            Data loading, filtering, sorting, pagination
types/
  link.ts             TypeScript interfaces
scripts/
  add-link.mjs        CLI to scaffold new entries
```

## Theming

The design uses CSS custom properties defined in `app/globals.css` and exposed to Tailwind v4 via `@theme inline`. Key tokens:

| Token | Value | Purpose |
|-------|-------|---------|
| `--accent` | `#00e5ff` | Neon cyan for headings, links, highlights |
| `--secondary` | `#818cf8` | Indigo for cards, borders, pills |
| `--background` | `#060a14` | Near-black base |
| `--surface` | `#111827` | Card background |

## License

MIT
