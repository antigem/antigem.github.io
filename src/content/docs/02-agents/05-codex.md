---
title: Set up and use Codex
sidebar: Codex
description: Sign in with ChatGPT or connect a Responses API. Set reasoning and approvals, review a plan and reconnect Codex without losing your place.
updated: 3.0.0-beta.11
aliases: ["codex setup", "codex login", "chatgpt login", "codex reasoning", "codex api key", "openssl"]
---

Codex is OpenAI's coding agent. It can inspect a project, plan a change, edit files and run commands under the permissions you choose. The Codex program runs on the machine selected in AntiGem. Its chats share one Codex server on that machine.

## Install Codex

1. Open **Settings → Agents → Codex → Account & CLI**. If Codex is missing, [enable it in Manage agents](/docs/agents/overview/).
2. Check the location next to the agent's name. Tap **Install Codex** if offered. In the phone's Termux environment, the installer also installs OpenSSL. For a connected PC, manage the installation on the computer.
3. Wait for the installation output to finish. Look for a version under **Codex CLI**. **Starts when needed** means the program is installed and can start on demand.
4. Choose **one** setup below. A ChatGPT account uses your plan. A custom API uses the credentials and limits of the provider you select.

:::gallery
![Codex offers to install OpenSSL with the agent.](/screens/b11-codex-start.webp "frame")

![Watch the current stage under Install. Let it finish before acting on an earlier status line.](/screens/b11-codex-installing.webp "frame")
:::

## Sign in with ChatGPT

![The installed version appears above the account card. Choose Sign in with ChatGPT or Use a code.](/screens/b11-codex-signin.webp "frame")

1. In **Account & CLI**, tap **Sign in with ChatGPT**. **Switch to ChatGPT** can appear when the CLI is already using an OpenAI API key.
2. Open the sign-in page and select the intended account in the browser. Complete the prompts there. Return to AntiGem.
3. Tap the refresh icon beside the account. Check the account and plan shown. To correct a wrong account, finish active work, tap **Sign out**, confirm and sign in again.
4. Start a new **Codex** chat. Tap the model name and choose a model in the ChatGPT group. For your first message, try **“What is a Git branch? Answer in one sentence without running commands.”**

### The browser finished but AntiGem still asks me to sign in

Tap **Cancel** on any pending sign-in. Choose **Use a code → Open sign-in page**, sign in there and enter the code AntiGem shows. Return to the app and refresh. A remote server uses the code flow automatically.

The account may need device code sign-in enabled under its security settings. If a code expires, cancel the attempt and request a new one. Use a code only for the sign-in you started. Keep the code, link and account files private.

## Connect a Responses API

For a worked example, see [set up OpenAI](./08-bring-your-own-models.md#openai-api-with-codex).

The pictures below use a local simulated provider named **Sample**. Its address and model names belong to this demonstration. Enter the values issued by your provider.

Use this route for an API key, a company gateway or a local model server. The endpoint must support **OpenAI Responses** with the model you select. If it supports only Chat Completions, use [OpenCode](/docs/agents/opencode/) instead.

:::gallery
![The provider page has presets and a Custom option.](/screens/b11-codex-providers.webp "frame")

![Supply the base address under Connection. This agent requires Responses support.](/screens/b11-codex-custom.webp "frame")
:::

1. Open **Settings → Agents → Codex → Providers → Add a provider**. Choose **+ Custom** or a matching preset such as **+ OpenRouter**, **+ Ollama** or **+ LM Studio**.
2. In **Connection**, enter a recognizable **Name**. Use the provider's **Base URL**. If the full request address ends in `/v1/responses`, enter the part through `/v1`. Codex appends `/responses` itself.
3. Enter **API key** in the masked field. Leave it empty for a server that needs no key. For a key already in the Codex server's environment, leave the new key field empty and set **Advanced → Key from an environment variable** to its variable name.
4. Switch to **Models → Fetch from the endpoint**. This reads `/models` under the base URL. Select one model and tap **Add** with the count. If the server has no list, enter the exact model ID without spaces and tap **+**.
5. Tap the added model. Check **Context window (tokens)**, **Max output tokens**, **Reads images** and **Reasoning efforts** against that model's capabilities. Leave every effort unselected if the server rejects reasoning settings. Choose **Default effort** if the model offers several.
6. Tap **Test** beside that model, or return to **Connection → Test connection** for the first model. This sends a short request with your configured credentials and may incur a charge. Look for **Connected** and a reply. A successful list fetch alone can't confirm a Responses request will work.
7. Tap **Save**. Start a new Codex chat, open the model picker and choose your model under the provider name. Ask the one-sentence question above.

:::gallery
![Choose a model from the list, then tap Add with the count.](/screens/b11-codex-options.webp "phone")

![Only enable image input and reasoning levels your model supports.](/screens/b11-codex-details.webp "frame")
:::

**Not signed in · Custom API configured** can be expected here. It means you have configured API models without a ChatGPT login. To use ChatGPT as well, sign in separately.

:::gallery
![A green result means this short test succeeded. The example uses a local simulator.](/screens/b11-codex-test.webp "phone")

![Select the saved model in a new chat. Sample and demo-a are simulated names.](/screens/b11-codex-pick.webp "frame")
:::

### Edit an endpoint or key

Open the same **Providers** page and edit the provider. If an existing key hint is shown, leaving the key field blank keeps it. Enter a replacement to change it. In **Advanced**, add only the headers or query parameters the provider requires. Use one header per line in `Name: value` form and one parameter per line in `name=value` form.

- **Context window of models without one** fills a missing model size. The editor assumes 272K if no size is known. A smaller model may need its actual limit set to avoid oversized requests.
- **Retries when a request fails** accepts 0–10. Zero disables retries. Leave it blank to use Codex's default.
- **Stream idle timeout (seconds)** limits how long the provider can stay silent. A blank value inherits **Providers → Response timeout**. Built-in OpenAI and ChatGPT chats use Codex's own limit.

New chats use saved edits right away. Existing chats can keep the old settings. After work finishes, choose **Restart Codex now** if prompted, or **Account & CLI → Restart**. Removing a provider deletes its saved key and models here. Chats tied to it cannot continue until you add it again.

If a provider configured in `config.toml` appears, **Import it** copies the configuration into the app. Review any missing key prompt. If that provider already takes over the default route, **Import, and use ChatGPT by default again** also restores the ChatGPT route for built-in models.

### Switch providers in a conversation

Prefer **Start a new chat with it** in the switch dialog. **Move this chat** continues as a copy on the other provider when you send the next message. The whole conversation goes to that provider and can use many tokens. Hidden reasoning stays behind. The old chat goes to **Archived**.

## Plan a change and control access

1. In a new Codex chat choose a practice project. Tap the sliders beside the model and set **Approvals → Read only**.
2. Turn on **Plan mode**. Send **“Plan a two-line installation section for README.md. Show what you would change.”**
3. Inspect the plan and ask for revisions if needed. Once Codex has a plan and the reply has stopped, **Implement plan** appears in the same menu. Tapping it asks Codex to carry out the plan.
4. Inspect requests above the message box. Review the path, proposed edit or command. Choose **Allow** for that request, or **Deny** and tell Codex what to do instead. If you only wanted a plan, leave it there.
5. Review the change in the editor. In a Git project, `/review` asks Codex to inspect uncommitted changes. You can add a focus, for example `/review check that the instructions match the scripts`.

Choose **Settings → Agents → Codex → Permissions → Approvals** for new chats. Check the active mode in the chat before sending.

| Approvals | What Codex can do |
| --- | --- |
| Read only | Read the project and ask for extra access to change it |
| Ask first | Edit project files and run known safe commands. Other commands need approval. |
| Auto | Edit and run commands inside the project. Access outside it or online can trigger a request. |
| Full access | Act without the Codex sandbox or permission prompts, including network use |

**Allow for this turn** ends with the current turn. **Allow for this session** lasts until a restart. **Always allow** saves the displayed command rule and can cover future commands with that prefix. Prefer the narrowest choice. See [Permission examples](/docs/agents/permissions/).

![Open Approvals to change the current chat. The checkmark indicates the current mode.](/screens/b11-codex-approvals.webp "phone")

## Reasoning, context and usage

Open the sliders and choose **Reasoning**. Only supported levels appear. Start at the default for ordinary edits. Try a higher effort for a tricky problem if you can spare the extra time and usage. If a custom provider rejects that choice, edit the model's **Reasoning efforts**.

Open **Settings → Agents → Codex → Usage limits** and refresh to see the reported share **used** and reset times. The model picker can show how much is **left**. Changing models in a shared limit group won't replenish it. For custom API charges, check the provider's own account. **No limits reported** means the app lacks that information.

**Context** shows how much conversation fits in the model's working memory. When the chat is idle, `/compact` summarizes earlier messages. Keep a copy of essential details first. The usage meter can wait until the next request to update.

:::gallery
![Open Reasoning in the Codex controls when supported by the model.](/screens/b11-live-control.webp "phone")

![Choose a supported effort level. This list varies by model.](/screens/b11-codex-reasoning.webp "phone")

![With Plan mode on, this draft has Low reasoning and Read only approvals.](/screens/b11-codex-plan.webp "phone")
:::

## Follow work while Codex runs

- **Steer the current turn** sends a correction into the running task. **Queue for the next turn** holds a follow-up. Tap **↑** beside a queued regular message if it should go sooner. Review the warning if **Stop and send** appears.
- To inspect another worker, expand the number and arrow beside the parent chat in the sidebar, or tap **Open subagent chat** on a matching tool card. Reopen the parent after a disconnect to reload activity.
- Send `/btw What does that warning mean?` in an existing supported chat without attachments. The side panel can run tools under your current permissions. **Stop side question** stops that request. Clearing the panel leaves any file changes in place.
- Type `/` to see available commands. `/fork` copies an existing chat, `/model` opens model selection, `/mcp` opens tool settings and `/status` opens Codex settings.

## Connect tools, plugins and skills

1. Open **Settings → Agents → Codex → MCP servers**. Choose a **Quick presets** entry such as **Browser**, or choose **Custom server** and enter a remote HTTP address or a command to run on the Codex host.
2. Tap **Save**. Look for **Connected** with a tool count. If needed, open **Details**, fix the entry and tap **Retry**. **Retry MCP reload** applies changes that were saved but couldn't load.
3. For a server slow to start, set **Startup timeout (seconds)** to a positive whole number, such as 60. Clearing it restores the default. This only affects startup.
4. Start a new chat to see the tools. To stop loading a server in new chats, turn off its switch.

For plugins, open **Plugins → Discover**, search and review the source before installing. Use **Include remote catalog when browsing** for a broader list, or **Marketplaces → Add a marketplace** for a trusted GitHub repository. Manage existing plugins in **Installed**. Use **Skills** for reusable instructions from GitHub. Start a new chat after changes.

## Fix a stuck or broken Codex session

| Symptom | What to try |
| --- | --- |
| Missing `libssl.so.4` or `libcrypto.so.4` on the phone | In **Account & CLI**, tap **Refresh and update Codex and OpenSSL**. Read the last lines of the package log before retrying. |
| Reconnecting repeatedly | Wait briefly, reopen the chat and inspect the last reply, queue and file changes before resending. Check for a pending approval. |
| Only old chats fail after editing a provider | Try a new chat with that provider. Finish other work, then use **Account & CLI → Restart**. It interrupts all active Codex replies on the host. |
| Server offline or Server update needed | Check **Settings → About & help → Troubleshoot**. Reconnect to the correct machine. Update its bridge if requested. Updating Codex alone cannot add missing bridge features. |
| Plugin catalog or commands missing | Check the Codex version in **Account & CLI → Check for updates**. Apply the update, then start a fresh chat. |
| A model is listed but returns 400, 401, 404 or 429 | Check the exact model, API format, endpoint and credentials using [API errors and reconnection](/docs/agents/provider-errors/). |
