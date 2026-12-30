---
title: Show a guide in a web view
sidebar: In-app reader
description: Open a single article, keep links in reading mode or load the Markdown source through the manifest.
---

## Open one section

Take a normal help URL and put `?embed=1` before its heading fragment. For example, [open just the setup article at the tools section](https://antigem.github.io/docs/getting-started/first-launch/?embed=1#choose-your-tools).

The embedded view keeps the title, description, local outline, images, code and links. It leaves navigation to the host. Links between help pages keep this mode. Implement Back in the host so readers can return to the previous article or the app.

Use the ordinary URL to share a guide with someone reading the website. Tap the link next to a heading or choose it from **On this page** to obtain a section URL.

## Load Markdown in a separate reader

1. Fetch [the article manifest](https://antigem.github.io/docs/manifest.json). Check the schema number before reading records.
2. Use **sections** for the topic list and **articles** for its entries. Match a section by its slug and keep the order in the file. Each article has a title, description, headings, website URL and Markdown source path.
3. Resolve the article's **path** against the site root. Read the front matter and use its Markdown body. Source-relative links point to sibling files. Look up the resulting path in the manifest to navigate by slug.
4. A screenshot named `/screens/name.webp` has small and large variants under `/screens/480/` and `/screens/960/`. Keep its alt text, aspect ratio and caption.
5. Support the [Markdown extensions](./01-markdown-guide.md) or open the article view for a page your renderer cannot display. Treat remote text as content. Don't grant it access to credentials, the device filesystem or the host app's privileged interfaces.

## Check a change

Open a link from a cold start and from another topic. Try a long title and a narrow screen, a code block, a table, a gallery and a link with a fragment. Confirm that the heading remains visible and Back returns to the page the reader came from.
