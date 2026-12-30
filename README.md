# AntiGem website
[Android documentation plan and release coverage](DOCS-PLAN.md)


The website of [AntiGem](https://github.com/antigem/antigem): home page, showcase, how it works, and the docs. Built with [SolidJS](https://solidjs.com) and Vite.

## Help improve the docs

The docs are new and still need work: some pages are thin, some screenshots are missing, and the app keeps changing. If you use AntiGem and want to help, contributions are very welcome:

- **Add a guide** for something you figured out (a setup, a workflow, a fix for a problem), so the next person doesn't have to ask.
- **Fix or update a page** that's wrong, unclear or out of date with the app.
- **Add screenshots** where a picture helps: `pnpm shots` lists the ones pages already ask for.
- **Simplify** text that's hard to follow.

Every docs page has an **Edit this page on GitHub** link at the bottom, which is the quickest way to suggest a change. For bigger additions, fork this repository, add or edit pages in `src/content/docs/` (see [Writing docs](#writing-docs) below), and open a pull request. Not sure where something belongs? Ask in the [Discord](https://discord.gg/pJvvTDTc6G) or open an issue.

```bash
pnpm install
pnpm dev        # http://localhost:5173/
pnpm build      # static site in dist/
node scripts/check-docs.mjs  # check articles, internal links, headings and images after building
pnpm preview    # serve dist/ to check the build
pnpm images     # small copies of new screenshots in media/screens/
pnpm shots      # list the screenshots the docs ask for that don't exist yet
```

## Where things are

```
.
  index.html                  page shell, meta tags, theme script (runs before the first paint)
  vite.config.ts              base path, extra routes for the build
  plugins/
    docs.ts                   finds the docs pages, makes the sidebar + search index, writes one HTML file per route
    markdown.ts               Markdown -> HTML at build time (callouts, steps, screenshots, code colors)
  media/screens/              original screenshots (big)
  public/screens/480, 960/    small copies made by `pnpm images` (these are what the site loads)
  src/
    pages/                    Home, Showcase, HowItWorks, NotFound, docs/ (layout, page)
    components/               Header, Footer, ThemePicker, Search, Viewer, docs/ (blocks for .tsx pages)
    content/docs/             THE DOCS: one file per page
    lib/site.ts               links (GitHub, Discord, releases…) used everywhere
    lib/screens.ts            the screenshot list used by the home and showcase pages
    lib/theme.ts              the themes list
    styles/                   themes.css (colors), base.css, home.css, pages.css, docs.css
```

## Writing docs

Every `.md` file in `src/content/docs` is a page; every folder is a sidebar group. The number in front of a name sets the order and is left out of the URL:

```
src/content/docs/01-getting-started/02-installation.md  ->  /docs/getting-started/installation
```

Start each file with front matter:

```md
---
title: Install AntiGem
description: One line. Shown under the title, in search and in link previews.
sidebar: Installation   # optional, shorter sidebar name
draft: true             # optional, shows a "Draft" badge
---
```

Put a value in quotes if it contains `: `.

On top of normal Markdown you get callouts (`> [!TIP]`), numbered steps (`:::steps`), screenshots (`![Caption](/screens/name.webp "phone")`), galleries, cards, fold-outs and highlighted code with a copy button. The full guide, with examples, is a docs page: run `pnpm dev` and open **Docs → Writing these docs → Markdown guide** (`src/content/docs/13-writing-docs/01-markdown-guide.md`).

Use Markdown for shared help pages. See [Show a guide in a web view](src/content/docs/13-writing-docs/02-solid-pages.md) for article links and the manifest. The site can also load components, but the Markdown reader and manifest only include Markdown.

[DOCS-PLAN.md](DOCS-PLAN.md) records the Android edition. The older PLAN.md describes the original site design and is historical.

## Screenshots

1. Put the screenshot in `media/screens/` (PNG, JPG or WebP).
2. Run `pnpm images`. It writes `public/screens/480/<name>.webp` and `public/screens/960/<name>.webp`.
3. Use it as `/screens/<name>.webp` in Markdown, or `<Shot src="<name>" />` in a `.tsx` page. The browser picks the size it needs.

Use `"phone"` for screenshots that already have a phone frame (like the current ones) and `"frame"` for plain screen captures.

**Screenshots that don't exist yet.** A page can ask for a screenshot before anyone has taken it: write it as usual, with a caption that says what to capture. The production build leaves a missing screenshot out completely (no broken image, no gap). `pnpm dev` shows a dashed "Screenshot needed" box instead, and a pill in the corner of docs pages hides them so you can see the page as readers will. Add the file to `media/screens/` and run `pnpm images`: the page picks it up without an edit. `pnpm shots` lists every missing one (`--md` for a checklist).

## Themes

Six themes plus "Match device": Midnight, Daylight, AMOLED, Nebula, Aurora and Sand. To add one, add a block to `src/styles/themes.css`, an entry to `src/lib/theme.ts`, and its name to the small script in `index.html`.

## The version badge

The "New vX is out" badge on the home page reads the app's `version.json` from the antigem repo (`site.versionJson` in `src/lib/site.ts`) in the browser, so it shows each new release without rebuilding this site.

## Fast on phones

- Only the home page is in the first download (about 34 KB of gzipped JS). Every other page and every docs page loads when opened.
- Markdown and code highlighting are done at build time: no Markdown or highlighter code runs in the browser.
- Screenshots come in two sizes, with set width and height so nothing jumps while they load.
- Animations only move or fade things (no layout work), the frosted header is desktop-only, sections below the fold skip rendering until they come near, and "reduce motion" is respected.

## Deploying

The site is published at **https://antigem.github.io/**, the GitHub Pages of this repository (`antigem/antigem.github.io`, the `antigem` organization's site). The **Pages** workflow (`.github/workflows/pages.yml`) runs `pnpm build` and deploys `dist/`. `pnpm build` writes a static site with an `index.html` per page (so shared links open the right page and show the right preview) and a `404.html`. The base path `/` and the address in `.env` already match.

**Publishing:** push to `main`. The workflow runs by itself and a minute or two later the site is updated. To publish again without a push, run **Actions → Pages → Run workflow**.

**One-time setup:** in this repository, **Settings → Pages → Build and deployment → Source: GitHub Actions**.

**Old links:** the site used to be at `https://antigem.github.io/antigem/`. Links under `/antigem/` open the 404 page, which sends them on to the same page at the root (see `src/index.tsx`).

**Another address:** to serve the site somewhere else (a custom domain, or under a sub-path), build with `SITE_BASE=/` (or `/<path>/`) and set `VITE_SITE_URL` in `.env` to the new address.

`public/google64cb7fc0d9f55b2e.html` is the Google Search Console verification file from the old site, kept so the verification still works.

## Reading guides inside another client

Every Android help article is authored in Markdown. To show one article without the site header, footer or sidebars, append `?embed=1` before the fragment. For example, [open the Linux setup step](https://antigem.github.io/docs/getting-started/first-launch/?embed=1#choose-your-tools). Internal help links retain this view. The host supplies its Back action. Ordinary links still open the complete site.

For a custom reader, the production build publishes [docs/manifest.json](https://antigem.github.io/docs/manifest.json). Each article has a stable slug, section, title, heading IDs, page URL and Markdown path. Resolve the URL and path against the deployment root. Relative Markdown links use the source file's directory. For a screenshot like `/screens/example.webp`, use `screens/480/example.webp` or `screens/960/example.webp` relative to the deployment root. The source supports front matter and the containers in the Markdown guide. Use the article view if you need the same rendering and interactive image controls as the website.

Search loads article text only when opened. Include visible labels and likely symptom wording in the relevant section so a search can link directly to it.

### Settings reference

The walkthroughs above each release reference are hand-written. Refresh the label lists from a matching copy of the Android guide with `node scripts/settings.mjs ../antiGem/app-guide/beta/references/settings.md`. Read the visibility rules in the script before changing editions. Content below the release marker is replaced. Keep explanations and screenshots above it. Device, host and agent choices can change which rows appear together.

## Navigation and search

The optional `groups` object in a folder's `_meta.json` orders related pages together without renaming a single URL. Use slugs without the numeric prefix, such as `"Chat": ["chat", "chat-controls"]`. Unlisted articles follow in file order. Invalid or duplicate group links stop the build.

Use the optional Markdown front matter `aliases: ["chat history", "sidebar"]` for common search phrases. The search box offers titles and sections immediately while it loads the full-text index. Search stays in the reader's browser.

After `pnpm build`, run `node scripts/check-docs.mjs` with a current Node.js version that can load TypeScript. It checks the built manifest, local links, heading fragments, image variants and alt text. All images referenced by published articles should exist. A screenshot blocked by the operating system should be explained in text. Retake screens from a clean demo project whenever a path changes.
