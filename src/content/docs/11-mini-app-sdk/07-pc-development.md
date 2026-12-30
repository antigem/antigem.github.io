---
title: "Develop Mini Apps on a PC"
sidebar: "PC development"
description: "Write source on a computer, sign and verify packages with agapp.mjs and run them on your Android device."
updated: 3.0.0-beta.11
---

Write Mini App source on a computer, then run it in AntiGem on Android. Use the phone's authoring tools for live changes, or copy a development folder. For distribution use `agapp.mjs` with the same signing key on both machines.

Keep the signing key outside the source folder. Review [signing and backups](./06-signing-and-distribution.md) before creating or importing a key.

## What runs where

| Task | Phone | PC |
|---|---|---|
| Run and test an app | Yes (Mini Apps) | No |
| Write the code | Yes (any agent, the IDE) | Yes |
| Hot reload, console, screenshots | Yes | Through the Mini App Developer MCP |
| Create a developer key | Mini Apps → key icon | `agapp.mjs keygen` |
| Sign a package | App info → **Export signed package** | `agapp.mjs sign` |
| Verify a package | Automatically on install | `agapp.mjs verify` |
| Install a package | Yes | No (copy it to the phone) |

## agapp.mjs

The signing tool uses Node 18 or later and has no package dependencies. Choose a source matching the app version.

- the phone: `~/mini-apps/tools/agapp.mjs` (AntiGem puts it there and updates it with every AntiGem version, so copy it again after an update);
- [the beta.11 source file](https://github.com/antigem/antigem/blob/v3.0.0-beta.11/app/src/main/assets/mini-apps/tools/agapp.mjs) under `app/src/main/assets/mini-apps/tools/`.

Copy it anywhere on the PC.

```bash
node agapp.mjs keygen --developer "Your Name" --out dev.agkey [--force]
node agapp.mjs sign <app-folder> --key dev.agkey [--out file.agapp]
node agapp.mjs verify <file.agapp>
node agapp.mjs info <file.agkey>
```

**Password.** Every command that opens a key reads the password from the `AGAPP_PASSWORD` environment variable, or asks on the terminal. `keygen` asks twice and needs at least 8 characters. Without a terminal and without the variable it stops with "No terminal to ask for the password: set AGAPP_PASSWORD".

### keygen

```bash
node agapp.mjs keygen --developer "Your Name" --out dev.agkey
```

```
Key for Your Name written to dev.agkey
Fingerprint AB12:CD34:EF56:7890
Keep it safe: updates of your apps must be signed with this key.
```

Creates a new EC P-256 key, encrypted with your password, readable only by you (file mode 600). It refuses to overwrite an existing file unless you pass `--force`. Only make a new key if you don't have one yet: use the phone's backup otherwise ([below](#one-key-on-the-phone-and-the-pc)).

### sign

```bash
node agapp.mjs sign ./tally --key dev.agkey
```

```
Signed com.example.tally 1.0.0 (code 1000000, 4 files) as Your Name AB12:CD34:EF56:7890
→ com.example.tally-1.0.0.agapp
```

- Reads `manifest.json` (it must be valid JSON with a valid `id`), packs every file and writes `<id>-<version>.agapp` in the current folder, or `--out`.
- Skips names starting with `.`, `node_modules`, a top-level `META-INF` (a nested one is packaged) and symbolic links (it prints `skipped symlink: …`). The phone skips the same files.
- `version_code` may be a whole number or a string of digits; anything else stops with `"version_code" must be a whole number (got …)`. Without it, the code comes from `version`, by the same rule as on the phone ([manifest.md](./03-manifest.md#version-and-version_code)).

### verify

```bash
node agapp.mjs verify com.example.tally-1.0.0.agapp
```

```
OK  com.example.tally 1.0.0 (code 1000000)
    4 files, signed 2026-11-12T06:15:00.000Z
    developer Your Name  AB12:CD34:EF56:7890
```

Checks the same things as the phone's installer (signature, every file's hash, no missing or extra files, safe paths, manifest id, version and `version_code` equal to the signed ones), plus a few more: no unexpected files in `META-INF/`, a P-256 key, ZIP checksums and no duplicate entries. Run it before you publish.

### info

```bash
node agapp.mjs info dev.agkey
```

Prints the developer name, the short fingerprint and the full SHA-256 of the public key. Use it to check that a key file is the key your apps are signed with: the short fingerprint must equal the one in the phone's **Developer key** dialog and on the install screen.

## One key on the phone and the PC

The phone's key backup and `agapp.mjs` use the same `.agkey` file format, so one key can sign on both. Packages signed on either update apps installed from the other.

**Phone → PC:**

1. On the phone: Mini Apps → key icon → **Back up now**. The file goes to `Download/AntiGem/antigem-key-<name>-<8 hex>.agkey` and the share sheet opens.
2. Transfer the encrypted backup privately to your own computer and keep it outside the source tree.
3. `node agapp.mjs info antigem-key-….agkey` and compare the fingerprint.
4. Sign with `--key antigem-key-….agkey` and the backup's password.

**PC → phone:**

1. `node agapp.mjs keygen --developer "Your Name" --out dev.agkey`.
2. Copy `dev.agkey` to the phone.
3. Mini Apps → key icon → **Import**, pick the file, type its password. This replaces the phone's current key ([signing-and-distribution.md](./06-signing-and-distribution.md#restore-the-key)).

Keep `.agkey` files out of git (add `*.agkey` to `.gitignore`). In CI, pass `AGAPP_PASSWORD` as a secret, never in the command line or logs.

## Building on the phone from a PC agent

An agent on the PC can't run mini apps, but it can drive the phone through the **Mini App Developer MCP**: its tools write files into the phone's `~/mini-apps`, open the app, reload it, read the console, run JavaScript in the page, take screenshots, validate, sign and install. The development loop is in [getting-started.md](./02-getting-started.md#the-dev-loop-with-the-mini-app-developer-mcp) and the tools in [developer-mcp.md](./09-developer-mcp.md).

For a paired PC, open **Settings → Connections → Connect to PC**. For a remote server, use **Settings → Connections → Where agents run**. Confirm that the intended connection lets this agent reach the phone's authorized tools. Then add **Mini App Developer** in the [agent’s MCP settings](./09-developer-mcp.md#adding-it). A command in a regular PC shell changes PC files. The Mini App Developer tools write and inspect the Android development copy.

For an external client on a trusted development machine, use an authorized Android debugging connection and forward the phone tools port. The beta.11 release normally uses 8767. Check the current preset in case the port differs. For example, `adb forward tcp:8767 tcp:8767` forwards that port for the selected device. Use the exact endpoint and private header shown by the preset. Keep AntiGem open. Remove your test forward with `adb forward --remove tcp:8767` when finished.

## Getting files onto the phone

| What | How |
|---|---|
| A development app, while you work on it | Through the Mini App Developer MCP: files are written straight into `~/mini-apps/<folder>/` and the app reloads. |
| A development folder made on the PC | `adb push my-app /sdcard/Download/my-app`, then in AntiGem's terminal `cp -r /sdcard/Download/my-app ~/mini-apps/` (AntiGem needs its storage permission). `adb` can't write into `~/mini-apps` directly: it is inside AntiGem's private home. |
| A signed package | `adb push my-app-1.0.0.agapp /sdcard/Download/`, then tap it in a file manager, or Mini Apps → install icon → **Install from a file**. Or send it through any chat or email app, or host it and use **Install from a link**. |

A development copy with the same ID blocks an installed copy. Keep backups of source and private data before moving any development folder. A separate test installation avoids this conflict.

## A typical workflow

1. Keep the app's folder in git on the PC.
2. Develop and test on the phone through the MCP (or push the folder), with hot reload.
3. Bump `version`, then `node agapp.mjs sign ./my-app --key dev.agkey` and `node agapp.mjs verify my-app-….agapp`.
4. Publish the `.agapp` (for example as a GitHub release asset) and install or update it from a link ([signing-and-distribution.md](./06-signing-and-distribution.md#hosting-packages)).
## Generate a catalog for a repository

Use `agapp.mjs publish` only in a dedicated Mini App distribution directory. Put each app in its own folder under `apps/`, with a complete manifest and a unique ID. Preserve older releases elsewhere. The command rewrites `antigem-mini-apps.json` and removes obsolete `.agapp` files from `dist/`.

```bash
node agapp.mjs publish --repo ./my-catalog --apps apps --name "My catalog" --key ./private/dev.agkey
```

The tool signs changed apps and records their package paths, sizes, hashes, versions and signing key fingerprints. It can reuse unchanged packages. It flags duplicate IDs, a key change or a version that went backwards. Increase each changed app's version before generating a new catalog.

This command prepares local files. It does not upload them or add your repository to AntiGem’s **Get apps** catalog. Inspect the generated index and packages before distribution. For ordinary private sharing, recipients can install the signed package directly by file or HTTPS link.
