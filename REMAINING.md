# Remaining work — 36 files

72 of 108 files contain real code. These 36 are still placeholders:

## Custom components (13)
NavLink, ScrollToTop, ScrollRestoration, PromoBanner, TrustBanner,
ProcessSection, ReasonsSection, WhyInvestSection, FactorsToConsider,
CategorizedFAQ, ColorConsultationBlock, ServiceAreaBlock, InspirationGallery
→ all in src/components/

## Data (2)
src/data/articles.ts
src/data/serviceAreas.ts

## Service pages (6)
src/pages/services/ — Cabinetry, Commercial, DecksRestoration,
Exterior, FineFinish, Interior

## Top-level pages (15)
src/pages/ — About, AreaDetail, Areas, ArticleDetail, Contact,
DesignStudio, Gallery, Index, Insights, NotFound, PaintFinish,
PaintTypes, Services, SprayStudio, Videos

## public/ (3) — download directly from GHL
favicon.svg, placeholder.svg, robots.txt

---

# How to continue efficiently

1. In AI Studio, generate BUNDLE-7.txt etc. using the prompt format below.
2. **Download or copy the bundle into a .txt file and UPLOAD it** — do not
   paste bundle contents into chat.
3. Claude runs:  python3 SPLIT-BUNDLE.py <uploaded-bundle.txt> <project-root>
   This writes every file automatically and prints a line count per file,
   which is also the truncation check.

## Bundle prompt template

```
Create a new file in the project root called BUNDLE-N.txt

Into it, write the COMPLETE, VERBATIM contents of these files:

<list paths here, one per line>

Format: before each file, write a line exactly like this, with nothing else on it:
===== FILE: src/components/TrustBanner.tsx =====

Then the file's entire contents, unmodified.

Critical rules:
- Copy every file in full. Never truncate, summarize, or write "rest of file unchanged"
- Do not fix, reformat, lint, or improve anything. Byte-for-byte copies only
- Do not modify any existing project file. Only create BUNDLE-N.txt
- No commentary before, between, or after the files
```

# Notes carried over

- vite.config.ts imports @leadconnector/vibe-tagger (dev mode only). It is
  published on npm so `npm install` works. Remove it from BOTH package.json
  and vite.config.ts if you want it gone — removing from only one breaks the build.
- index.html loads two GHL-hosted scripts (LeadConnector chat widget,
  ReputationHub review widget). They keep working off-platform while the GHL
  account is active.
- Images are hosted on vibe.filesafe.space, not bundled locally. If the GHL
  project is ever deleted, those URLs die — download and self-host before then.
- Deploy: `npm run build` → dist/. Needs a catch-all rewrite to /index.html
  or react-router URLs 404 on refresh.
- bun.lock intentionally omitted; npm install generates its own lockfile.
