---
title: DeepSeek Harness
description: "DeepSeek's dsh agent: install, providers and keys, your own endpoints, permissions, plan mode, MCP, skills, plugins and browser access."
updated: 2.0.6
---

DeepSeek Harness (`dsh`) is DeepSeek's coding agent. AntiGem runs it in its Linux environment and shows its work as normal chat. You use it with your own key: DeepSeek, one of 24 built-in providers, or any endpoint that speaks the OpenAI, Anthropic or Gemini API.

**Where:** ☰ (top left) → **Settings** → **DeepSeek Harness**

The **DeepSeek Harness** row only shows when DeepSeek Harness is turned on in **Settings → Agents** (see [Choosing an agent](./01-overview.md)).

> [!NOTE]
> DeepSeek Harness runs in the normal (arm64) app. The x86_64 build and the [Ubuntu chroot](../05-power-features/04-ubuntu-chroot.md) don't have it yet: there it shows greyed out in **Settings → Agents**.

The DeepSeek Harness settings have these pages:

| Page | What it is for |
| :--- | :--- |
| **Install & server** | Install, update or remove dsh; start, stop, logs |
| **Providers & models** | API keys, your own endpoints, the default model |
| **MCP servers** | Tools every DeepSeek Harness chat can call |
| **Skills** | Add skills from GitHub, update or turn them off |
| **Plugins** | dsh's own plugins from npm or GitHub |
| **Browser access** | dsh's web page for the same chats |
| **Permissions** | What dsh may do on this device |

## How it works

The local server starts one DeepSeek Harness process that all its chats share, and talks to it through dsh's own SDK protocol. It starts by itself when a chat needs it, which takes a few seconds, and uses about 300 MB while it runs. **Stop when idle** on **Install & server** stops it again after a while without chats.

AntiGem installs one dsh version that was tested on the phone, and moves to a newer one only after it was tested too.

## Set it up

:::steps
### Turn it on

Open **Settings → Agents**, tick **DeepSeek Harness** and tap **Apply and restart app**.

### Install DeepSeek Harness

Open **Settings → DeepSeek Harness → Install & server** and tap **Install**. It takes a minute or two and about 0.7 GB. Keep the app open meanwhile: the log under the button shows the progress.

### Add a key

Open **Providers & models**. Add your key for a built-in provider (for example DeepSeek or OpenRouter), or add your own endpoint (below). Then choose the default model for new chats.

### Start a chat

Start a new chat, pick **DeepSeek Harness** in the agent tabs, and send a message. Change the model for a chat with the model picker, like with the other agents.
:::

## Your own endpoints

In **Providers & models**, add any other endpoint: a gateway, a local server like Ollama, LM Studio or vLLM, or a company proxy. Give it:

- a **base URL** and a **key** (a local server without a key works too),
- its **API type**: **OpenAI chat completions**, **OpenAI Responses**, **Anthropic Messages** or **Gemini**,
- extra headers, if the endpoint needs them.

Then **fetch the models** (with what each can do, like images and reasoning) and **test the connection** with one short message. You can set the reasoning levels per model.

> [!TIP]
> For Anthropic's own API, the built-in **Anthropic** provider is the easiest: it knows each model's settings. On your own Anthropic endpoint, newer Claude models need the **Adaptive thinking** switch on.

More about providers for every agent: [Bring your own models](./08-bring-your-own-models.md).

## Permissions

DeepSeek Harness has no sandbox on Android, so the app asks for it. Pick the mode in **Permissions**, or per chat with the chip above the message box:

| Mode | What happens |
| :--- | :--- |
| **Ask first** | Asks before commands, file changes, web access and MCP tools. Reading and searching files run. |
| **Auto-accept edits** | File changes run without asking. Commands, web access and MCP tools ask first. |
| **Full access** | Runs everything without asking. It can change any file the app can reach. |

With **Ask first**, the chat shows **Allow** / **Deny** before the step runs. You can also answer from the notification, the banner or the floating pet.

## In the chat

Above the message box, DeepSeek Harness chats have a row of chips:

- **Plan**: in plan mode it looks around and writes a plan for you to approve, and changes nothing until you approve it. You can also type `/plan` with a task.
- **Reasoning**: how much the model thinks before it answers, for models that support it.
- **Context**: how much of the model's context window the chat fills. Tap it to **Compact the chat**: the chat so far is replaced by a summary, so the next replies cost less (`/compact` does the same).
- **To-dos**: the agent's to-do list for the current task.
- **Browser**: open this chat in dsh's own web page (see below).

It also has `/goal`, images, and its questions answered inside the chat. A subagent's card opens the subagent's own chat. A message you send while it works waits for the next turn; **Send now** gives it to the agent right away.

## MCP servers, skills and plugins

- **MCP servers**: the presets of the other agents (like **REA** and the app's own MCP servers) and your own local (command) or remote (HTTP) servers. See [MCP: how agents use tools](../04-tools-and-extensions/01-mcp-explained.md).
- **Skills**: add skills from GitHub, update them or turn them off. They show in the `/` menu of the chat.
- **Plugins**: dsh's own plugins add tools, services and panels to DeepSeek Harness. They are installed from npm or GitHub into AntiGem's own DeepSeek Harness profile, with a live log.

## Browser access

Off by default. Turned on in **Browser access**, DeepSeek Harness also serves its own web page on this device: the same chats, continued live in the app, behind its own login. Open it from the **Browser** chip in a chat, **In the app's browser** or **In your browser**. Signing in needs the link the app gives.

The page belongs to dsh: it may look different from the app and change with dsh's versions.

## Troubleshooting

:::details "DeepSeek Harness is not installed"
Open **Settings → DeepSeek Harness → Install & server** and tap **Install**.
:::

:::details DeepSeek Harness is greyed out in Settings → Agents
This is the x86_64 build, or the agents run in the Ubuntu chroot. DeepSeek Harness doesn't run there yet. To use it in the chroot case, switch **Settings → Where agents run** back to **AntiGem**.
:::

:::details The app offers to reinstall DeepSeek Harness
Older installs used npm, which kept many copies of the same library. Reinstalling makes it start 2 to 2.5 times faster and take 0.7 GB instead of 1.1 GB. Your chats, settings, keys and plugins stay. You can do it later in **Install & server → Check / repair**.
:::

:::details No models in the model picker
Add a key in **Providers & models**, or fetch the models of your own endpoint there.
:::

:::details DeepSeek Harness hangs or doesn't answer
Open **Settings → DeepSeek Harness → Install & server** and tap **Restart**. Replies that are running stop, but your chats stay. **Recent log** shows what went wrong.
:::

:::cards
- [Choosing an agent](./01-overview.md) — Compare the five agents.
- [Bring your own models](./08-bring-your-own-models.md) — Providers and your own endpoints for every agent.
- [MCP: how agents use tools](../04-tools-and-extensions/01-mcp-explained.md) — What MCP servers are.
- [Chat](../03-using-the-app/02-chat.md) — Messages, approvals and attachments.
:::
