---
title: Build AntiGem from source
description: Build the app yourself, how the code is organized, and how to contribute.
updated: 3.0.0-beta.11
---

AntiGem is open source (GPLv3). You can build the APK yourself, change it, and send improvements back.

## What you need

- **JDK 21**
- The **Android SDK** (the project compiles against a recent API level; Android Studio installs what's missing)
- **Go** (for the bridge, `agy_ide_bridge`; see `agy_ide_bridge/go.mod` for the version)
- For the x86_64 build: the **Android NDK** (its bridge is linked through the NDK's clang)
- A Linux or macOS computer is easiest

## Build it

```bash title="Terminal"
git clone --branch v3.0.0-beta.11 https://github.com/antigem/antigem.git
cd antigem
./scripts/build_all_apks.sh --x86_64
```

The script builds the bridge and the app for x86_64 and copies the debug APK to `output/`. The package name and signing key of a developer build can differ from the public release. Use an isolated development device. For the signed app, follow [the download guide](../01-getting-started/04-downloads.md).

## How the code is organized

```text title="The repository"
antigem/
├── app/src/main/
│   ├── java/ai/antigem/
│   │   ├── data/          agent backends (agy, claude, opencode, codex), terminal, ADB, automation, notes, updater…
│   │   ├── domain/        chat models and parsing
│   │   └── ui/            Compose screens: chat, IDE, browser, notes, settings…
│   ├── java/com/termux/   Termux's terminal-view widget
│   └── assets/browser-runtime/  the plugin host and its Chrome API
├── agy_ide_bridge/        the Go bridge: agy hub, agent relays, Git, plugins
├── extensions/            bundled plugins
├── extension_docs/        plugin SDK docs and examples (also on this site)
├── mini_app_docs/         mini app SDK docs (also on this site)
├── scripts/               build, backup and restore scripts
└── version.json           version and changelog used by the in-app updater
```

See [How AntiGem works](../01-getting-started/03-how-it-works.md) for how the parts fit together.

## Contribute

- **Bugs and ideas:** [GitHub issues](https://github.com/antigem/antigem/issues). See [Getting help and reporting bugs](../08-help/04-get-help.md).
- **Code:** fork, make a branch, and open a pull request with what you changed and why.
- **These docs:** every page has **Edit this page on GitHub** at the bottom; the docs live in the [website repository](https://github.com/antigem/antigem.github.io). See [Markdown guide](../13-writing-docs/01-markdown-guide.md).
- **Talk first** about big changes in the [Discord](https://discord.gg/pJvvTDTc6G).
