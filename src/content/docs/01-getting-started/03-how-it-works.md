---
title: How AntiGem works
sidebar: How it works
description: What runs where. The app, the bridge, the agents and the Linux environment, in plain words.
updated: 3.0.0-beta.11
---

You don't need to know any of this to use AntiGem. It helps when something doesn't work, or when you choose between running the agents on the phone, in the Ubuntu chroot, on a server or on your PC.

## The three layers

```text title="What runs where"
┌───────────────────────────────────────────────────────────┐
│                       AntiGem app                         │
│      chat · IDE · terminal · browser · settings           │
│      built-in MCP servers · Jarvis                        │
└───────────────┬──────────────────────────────┬────────────┘
                │                              │
┌───────────────┴──────────────────┐   ┌───────┴────────────┐
│     The bridge (agy_ide_bridge)  │   │  Antigravity hub   │
│  files · Git · plugins           ├──►│  (Google's agy)    │
│  starts and watches the agents   │   └────────────────────┘
└──────┬─────────────┬─────────────┬┘
       │             │             │
┌──────┴──────┐ ┌────┴────────┐ ┌──┴──────────┐
│ Claude Code │ │  OpenCode   │ │    Codex    │
│ one program │ │ one shared  │ │ one shared  │
│  per chat   │ │   server    │ │ app-server  │
└─────────────┘ └─────────────┘ └─────────────┘
```

1. **The app** is what you see: the chat, the IDE, the terminal, the browser, the settings. It also hosts AntiGem's own MCP servers (browser, terminal, Android, notes, theme, Jarvis…), so agents can use parts of the app as tools.
2. **The bridge** is a small program that runs in the [Linux environment](./02-key-concepts.md#linux-environment). It starts each agent, passes your messages to it, and sends its answers back to the app. It also does the file, Git and plugin work for the app.
3. **The agents** include Google’s `agy`, Anthropic’s `claude`, OpenCode and OpenAI’s `codex`. Each has its own installation, permissions and ways of talking to a model. On-device chat uses a separate local model runtime.

The app reads each agent's structured output, not its terminal text. That's how it can show streaming replies, tool cards, approvals, questions and file changes as normal chat parts.

![A working bridge and an online Antigravity hub are separate checks. Neither confirms a provider login.](/screens/b11-connections-ready.webp "phone")

## Where your messages go

The selected agent can send your prompt, attachments and relevant project content to its model provider. Running a coding agent on the phone does not make an online model private or offline. Check the active provider before sharing anything confidential.

The host that runs the agent can store its credentials and history. For example, after connecting to a PC you may need to sign in on that PC. Phone tools such as the built-in browser may still work on Android. The terminal can also have a separate connection.

**On-device** runs a downloaded model locally for conversation. Downloading a runtime or model still requires connectivity. **Privacy & analytics** controls optional app statistics separately from the requests you make to a model.

## The Linux environment

For local coding tools you can install the Linux environment during first launch. It uses [Termux packages](./02-key-concepts.md#termux-packages).

- **Local installation.** AntiGem adjusts Termux package paths for its own application folder. The recommended environment works without root.
- **Private to the app.** It lives in AntiGem's private storage. Your phone's shared storage (Downloads, Pictures) is reachable once you allow **Files**.
- **Yours to extend.** Install supported packages with `pkg install` in the local terminal.

## Other places the agents can run

The active host affects available packages, sign-ins, work folders and history. Some phone features still require Android permissions.

| Where | What runs there | Good for |
| :--- | :--- | :--- |
| **AntiGem** (default) | Local agents and projects in the built-in Linux environment | Most people |
| **Ubuntu chroot** | Local agents and projects in Ubuntu (rooted phones) | `apt`, `sudo` and programs that need a normal Linux |
| **Your server** | Bridge, agents and projects on your server | Long jobs, a light phone, a fast machine |
| **Connect to PC** | The agents on your computer in AntiGem for VS Code; the same chats on both | Using your PC's agents and files from the couch |

Choose in **Settings → Connections → Where agents run** (and **Settings → Connections → Connect to PC** for the PC). See [Server mode](../05-power-features/02-server-mode.md), [Ubuntu chroot](../05-power-features/04-ubuntu-chroot.md) and [Connect to PC](../05-power-features/03-connect-to-pc.md).

## Want more detail?

The site's [How it works](/how-it-works) page goes deeper, with the protocols each agent uses.

:::cards
- [Key concepts](./02-key-concepts.md) — Every word explained.
- [What to download](./04-downloads.md) — The right file for your phone.
- [Debugging tools](../08-help/02-debugging.md) — See what each layer is doing when something breaks.
:::
