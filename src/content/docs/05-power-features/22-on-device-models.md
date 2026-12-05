---
title: On-device models
description: "Chat offline with an AI model that runs on your phone's GPU, with no account and no internet."
updated: 2.0.6
---

On-device models run on your phone itself, on its GPU. No account, no API key and no internet once the model is downloaded, and nothing you write leaves the phone. Good for quick questions offline or for private text. They are smaller than the coding agents' models.

**Where:** ☰ → **Settings** → **On-device**

:::steps
### Turn it on

In **Settings → Agents**, tick **On-device** and apply.

### Download the runtime and a model

Open **Settings → On-device**, download the runtime, then a model. Check that your phone has the RAM the model lists.

### Start a chat

Start a new chat and pick **On-device** in the agent tabs. Your downloaded models are in its model picker.
:::

## Good to know

- On-device models need the agents' server on this phone in **Termux mode** (not the Ubuntu chroot or a server).
- They read text and images (models that can see read attached pictures), not audio. Use dictation to talk to them.
- They are a plain chat: no tools, MCP servers or app context. What the model reads before every chat is only what you set.
- When the chat fills the model's memory, older messages are summarized (auto-compact), so it can go on.

:::cards
- [Choosing an agent](../02-agents/01-overview.md) — The coding agents.
- [Bring your own models](../02-agents/08-bring-your-own-models.md) — Local models on your PC with OpenCode.
:::
