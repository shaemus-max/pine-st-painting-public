# Pine St. Painting — Local Development Setup

This project mirrors the folder and file structure of the Pine St. Painting site
built in GoHighLevel AI Studio. Every file is an empty placeholder waiting for you
to paste in the matching file's contents from GHL.

**Rule for every placeholder:** open the file, select all (Cmd+A), paste over it.
Do not append — the placeholder comment should be gone when you're done.

The only file already filled in is `package.json`.

---

## Step 1 — Install dependencies

```bash
cd pine-st-painting
npm install
```

This will take a minute. Nothing will run yet — that's expected until you've
pasted in at least the Step 2 files.

## Step 2 — Paste the config files first (in this order)

These control whether anything compiles at all. Do these before any component.

- [ ] `vite.config.ts` — **most important**; contains the `@/` path alias
- [ ] `tsconfig.json`
- [ ] `tsconfig.app.json`
- [ ] `tsconfig.node.json`
- [ ] `tailwind.config.ts` — your brand colours and fonts live here
- [ ] `postcss.config.js`
- [ ] `components.json`
- [ ] `eslint.config.js`
- [ ] `vitest.config.ts`
- [ ] `index.html`

## Step 3 — Paste the app entry points

- [ ] `src/main.tsx`
- [ ] `src/App.tsx` — defines every route; worth reading to confirm no page is missing
- [ ] `src/index.css` — Tailwind directives + CSS design tokens
- [ ] `src/App.css`
- [ ] `src/vite-env.d.ts`

## Step 4 — Paste the shared utilities

- [ ] `src/lib/utils.ts`
- [ ] `src/hooks/use-mobile.tsx`
- [ ] `src/hooks/use-toast.ts`
- [ ] `src/data/articles.ts`
- [ ] `src/data/serviceAreas.ts`

## Step 5 — Paste the UI primitives

`src/components/ui/` — 50 files. Most are unmodified shadcn/ui components, but
paste them all rather than reinstalling shadcn: AI Studio may have edited some,
and `image-comparison.tsx` is custom to this project and does not exist in shadcn.

## Step 6 — Paste layout + custom components

- [ ] `src/components/layout/Navbar.tsx`
- [ ] `src/components/layout/Footer.tsx`
- [ ] The 13 custom components in `src/components/`

## Step 7 — Paste the pages

15 files in `src/pages/` plus 6 in `src/pages/services/`.

## Step 8 — Copy the public assets

See `public/_PASTE-PUBLIC-ASSETS-HERE.txt`. Images and the favicon live here, and
missing them is the usual reason a locally-run site looks broken despite compiling.

## Step 9 — Run it

```bash
npm run dev
```

Open the localhost URL it prints. `npm run test` runs the Vitest suite.

---

## Notes

**`bun.lock` is intentionally not included.** GHL used Bun; `npm install` generates
its own `package-lock.json`. If you'd rather stay on Bun, run `bun install` instead
and paste in the original `bun.lock` first.

**`@leadconnector/vibe-tagger`** is a GHL-specific Vite plugin, referenced in
`vite.config.ts`. It is published publicly on npm (v0.3.1), so it will install fine.
It only tags elements for AI Studio's visual editor and does nothing useful locally —
once you're fully off GHL you can remove it from `package.json` *and* delete its
import and plugin entry from `vite.config.ts`. Remove it from only one of those two
places and the build will break.

**Deploying.** This is a static Vite SPA. `npm run build` produces `dist/`, which
drops onto Netlify, Vercel, or Cloudflare Pages. Because it uses client-side routing
via react-router, configure a catch-all rewrite to `/index.html` or every URL except
the homepage will 404 on refresh.

**Round-tripping.** Edits made locally do not sync back to GHL. Once you start
editing here, treat this project as the source of truth and stop editing in AI Studio,
or you'll end up reconciling two diverging versions by hand.
