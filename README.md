# Kalki UI Docs

Official documentation, interactive playgrounds, and component showcase for **[kalki-ui](https://www.npmjs.com/package/kalki-ui)** — live at **[https://kalki-ui.vercel.app/](https://kalki-ui.vercel.app/)**.

<div align="center">
  <a href="https://kalki-ui.vercel.app/"><img alt="website" src="https://img.shields.io/badge/docs-kalki--ui.vercel.app-0071e3?style=flat" /></a>
  <a href="https://www.npmjs.com/package/kalki-ui"><img alt="kalki-ui version" src="https://img.shields.io/npm/v/kalki-ui?style=flat&color=0071e3" /></a>
</div>

---

## Features

- **macOS-Inspired UI** — Translucent vibrancy top toolbar and sidebar, squircle brand mark, system font stack (`SF Pro` / `SF Mono`), and calibrated light & dark appearance synchronized with `prefers-color-scheme`.
- **Spotlight Search (`⌘K` / `Ctrl+K`)** — Keyboard-navigable dialog (`ArrowUp`, `ArrowDown`, `Enter`, `Escape`) searching all docs pages and components.
- **Interactive Playgrounds** — Live variant, size, and state controls paired with copyable TSX snippets rendered via CodeMirror.
- **Component Showcase** — Side-by-side searchable preview grid for Kalki UI components.
- **Quick Start Guide** — Step-by-step installation (`npm`, `yarn`, `pnpm`), stylesheet import, deep-import usage, and dark mode setup.
- **Color Palette Explorer** — Searchable Tailwind color matrix with click-to-copy HSL, RGB, HEX, and class tokens.
- **SEO & Static Route Generation** — Pre-generated route HTML metadata, `sitemap.xml`, and `robots.txt` via `scripts/seoPages.ts`.
- **Zero-Error Quality Gates** — Lazy-loaded routes via `React.lazy` + `Suspense`, strict TypeScript build (`tsc && vite build`), and ESLint (`0` errors).

---

## Getting Started

```sh
git clone https://github.com/RaviTejaLadi/kalki-ui-docs.git
cd kalki-ui-docs
npm install --legacy-peer-deps
npm run dev
```

> **Note:** `--legacy-peer-deps` is required because `eslint-config-standard@16` declares a peer range for ESLint 7 while the project uses ESLint 8. Vercel is configured with the same install command (`npm i --legacy-peer-deps`).

The dev server starts at `http://localhost:8847`.

---

## Scripts

| Script | Description |
| --- | --- |
| `dev` | Start Vite development server (port `8847`) |
| `build` | Type-check (`tsc`) and build production bundle + SEO route pages into `dist/` |
| `preview` | Locally preview the production build in `dist/` |
| `lint` | Run ESLint across `.js`, `.ts`, and `.tsx` files |
| `lint:fix` | Auto-fix ESLint issues |
| `format` | Format files with Prettier |

---

## Dependency Note (`kalki-ui`)

This repo depends on the published npm package:

```json
"kalki-ui": "^3.2.2"
```

Do **not** leave `"kalki-ui": "file:../kalki-ui"` committed on `main`, because Vercel builds this repository standalone without the sibling `kalki-ui` directory. When testing local unpublished changes in a monorepo:

1. Temporarily link `file:../kalki-ui` locally if needed.
2. Publish the new `kalki-ui` version to npm.
3. Update `package.json` to that published npm version before pushing to `main`.

---

## Project Structure

```text
kalki-ui-docs/
├── index.html                        # Root HTML with color-scheme meta & anti-FOUC theme script
├── scripts/seoPages.ts               # Build-time SEO HTML, sitemap.xml, and robots.txt generator
├── vercel.json                       # Clean URLs and legacy redirects (/components/model -> /modal)
└── src/
    ├── App.tsx                       # HelmetProvider, ThemeProvider, and Router
    ├── context/ThemeContext.tsx      # Light/dark state with OS preference listener & persistence
    ├── components/
    │   ├── Layout/                   # ComponentsLayout (translucent sidebar) & BlocksLayout
    │   ├── playground/               # Interactive prop playgrounds & PlaygroundShell
    │   ├── router/                   # AppLayout & route definitions
    │   └── shared/                   # Navbar, Spotlight DocsSearch, SideBar, SyntaxHighlighter, SnippetDisplay
    ├── pages/
    │   ├── homePage/                 # macOS window-frame Hero, Categories, Features, Footer
    │   ├── getStartedPage/           # Quick start stepper with npm/yarn/pnpm tabs
    │   ├── ComponentsShowCase/       # Live searchable preview grid
    │   ├── componentsPage/           # Lazy-loaded documentation pages by category
    │   ├── blocks/                   # Ready-to-use UI block examples
    │   ├── Colors.tsx                # Color palette explorer
    │   └── NotFound.tsx              # ErrorPage-powered 404 screen
    └── styles/
        ├── index.css                 # Tailwind directives & hybrid light/dark tokens
        └── docs.css                  # macOS glass materials, Spotlight dialog, layout & input styles
```

---

## Deployment

Pushing to the `main` branch of `github.com/RaviTejaLadi/kalki-ui-docs` automatically triggers a production deployment on Vercel to **[https://kalki-ui.vercel.app/](https://kalki-ui.vercel.app/)**.

Before pushing:

```sh
npm run lint
npm run build
```

---

## Tech Stack

- **Library**: [`kalki-ui`](https://www.npmjs.com/package/kalki-ui) (`^3.2.2`)
- **Framework**: React 18, TypeScript 5, React Router 6
- **Build**: Vite 2 + custom ESM `jsx-runtime` shim + SEO route plugin
- **Styling**: Tailwind CSS 3 + scoped prebuilt `kalki-ui/styles.css` + macOS vibrancy CSS
- **Code Blocks**: CodeMirror (`@uiw/react-codemirror`)
- **Primitives**: Radix UI (Dialog/Sheet), Lucide Icons
- **Hosting**: Vercel

---

## License

MIT © Ravi Teja Ladi
