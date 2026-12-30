---
title: Set up and use Claude Code
sidebar: Claude Code
description: Use a Claude subscription, Anthropic Console or a Messages API. Review plans, control edits, tune thinking and fix provider or memory problems.
updated: 3.0.0-beta.11
aliases: ["claude", "claude setup", "claude api key", "claude sign in", "anthropic api"]
---

Claude Code is Anthropic's coding agent. Each chat starts a Claude process on the selected machine. This lets you restart a single conversation after changing a provider. The first message can take longer while the process starts.

## Install and choose how to connect

![Set up Claude Code opens that agent's account and installation settings.](/screens/b11-claude-start.webp "phone")

1. Open **Settings → Agents → Claude Code → Account & CLI**. Missing Claude Code? [Enable it in Manage agents](/docs/agents/overview/).
2. Check the machine shown. If the program is missing, tap **Install Claude Code**. Watch the output and wait for the installed version.
3. Choose how this chat will be billed.

| If you have | Use |
| --- | --- |
| Claude Pro or Max | **Sign in → Claude subscription (Pro / Max)** |
| An Anthropic Console account for API billing | **Sign in → Anthropic Console (API billing)** |
| A key for a service offering Anthropic Messages | **Claude Code → Providers → Add a provider** |

You can keep a Claude login alongside custom models. Check the provider name in the picker before sending. API usage can be charged separately from a subscription.

:::gallery
![Install the CLI first. The account action is unavailable until the program is present.](/screens/b11-claude-account.webp "frame")

![Sign in asks which account will be billed. A custom API goes on the Providers page.](/screens/b11-claude-billing.webp "phone")
:::

## Complete browser sign-in

1. Choose one of the two **Sign in** options. Approve the intended account in your browser. If it closes, tap **Open the sign-in page again**.
2. Return to **Account & CLI**. Check the account shown. Use **Sign out** to correct a wrong account.
3. If AntiGem is still waiting for approval, select **Browser can't return to the app? Sign in with a code → Open code page**. Approve there, copy the whole code Claude displays and paste it back into the sign-in dialog. Tap **Submit code**. Keep the code out of chat and screenshots.
4. Start a new **Claude Code** chat and tap the model name. Select a model under Claude. Ask **“Explain the difference between a file and a folder in two sentences. Don't use tools.”**

If the sign-in expired, select **Cancel sign-in** and start again. **Sign in** applies to Claude's account. A custom API key belongs in its provider entry.

## Connect an Anthropic Messages API

For a worked example, see [set up Anthropic](./08-bring-your-own-models.md#anthropic-api-with-claude-code).

Claude Code sends requests to `<base URL>/v1/messages`. For example, if the full request URL is `https://example.com/anthropic/v1/messages`, enter `https://example.com/anthropic`. Replace this example with your provider's actual address. Use [OpenCode](/docs/agents/opencode/) for a service that supports only OpenAI formats.

![Choose how to send the provider key. The hint beneath Base URL shows the appended path.](/screens/b11-claude-custom.webp "frame")

1. Open **Settings → Agents → Claude Code → Providers**. Under **Add a provider**, choose a matching preset or **+ Custom**. A preset fills suggested values. Check that its endpoint and listed model IDs still match your account.
2. In **Connection**, enter the **Name**, **Base URL** and **API key**. A new entry needs a key. Choose **How the key is sent** to match the provider. **Bearer token** uses an Authorization header. **x-api-key header** sends the key in a dedicated header. Paste only the key in the key field.
3. Switch to **Models**. If the provider publishes a list, enter its complete **Models URL** and tap **Fetch the provider's list**. Tick one tool-capable model and tap **Add** with the count. For the OpenRouter preset, try **Only free models that can call tools** to narrow the suggestions.
4. If there is no list, enter the exact model ID and tap **+**. A friendly name in the model picker can be set separately.
5. Tap the model to edit **Context window (tokens)** and **Max output (tokens, optional)** if known. The context window tells Claude when it needs to summarize older messages. Leave **Thinking** on **Inherit** initially.
6. Use **Test** beside a model, or **Connection → Test connection** for the first one. This sends a short request and can cost money. Look for **Connected**, the model name and a reply.
7. Tap **Save**. Start a new Claude Code chat, tap the model name and choose the model in your provider's group. Send the short question above.

:::gallery
![A manual ID appears in the model list after you tap plus.](/screens/b11-claude-model-added.webp "frame")

![Start with Inherit for Thinking unless the provider requires a specific budget.](/screens/b11-claude-model-options.webp "frame")

![The local simulator answered the Messages request. Save the provider after the test.](/screens/b11-claude-test.webp "frame")
:::

### The server returned models but the list is empty

On **Models**, tap **Show the raw response** after fetching. Keep that response private. Check the HTTP status and the listed and kept counts. OpenRouter's free tools filter can exclude every result. If you relax it, check the model's price and tool support before making a request.

If the response contains models in an unusual format, tap **Field mapping & pagination…**. For example, given this fictional response,

```json
{
  "items": [
    { "slug": "demo-chat", "title": "Demo Chat", "limits": { "context": 8192 } }
  ]
}
```

set **List path** to `items`, **Id** to `slug`, **Display name** to `title` and **Context window** to `limits.context`. The model fields are relative to one entry. Leave other fields empty for detection. Fetch again. If only the first page arrives, match the provider's cursor, page token or next URL under **Pagination**.

### Adjust a provider without changing every chat

Use the provider editor's **Advanced** tab only for settings required by that provider.

- **Background model** can handle titles and summaries. Leave it empty to use the chat's model. Check the cost of any separate model you select.
- **Send a thinking budget** sends a token budget to compatible models when Thinking is on. If requests fail only when thinking, leave this off or edit that model and select **Never send**. **Custom budget** requires at least 1,024 tokens.
- **Default context window** and **Default max output** apply to models whose own sizes are blank.
- **Request timeout, seconds** overrides **Providers → Response timeout**. **Retries when a request fails** accepts 0–10. Set it to 0 while diagnosing a bad address or rejected key to avoid repeated requests.
- **Disable experimental betas** can help if the provider rejects beta headers or experimental fields with HTTP 400.
- **Headers** and **Environment** can override the connection settings. Add only documented entries, one per line. Keep their values private.

After saving edits, **Restart idle chats now** lets conversations on that provider pick them up. Finish any active reply, then use the chat's **⋮ → Restart chat** in the sidebar if needed. The conversation stays available.

If the page says `settings.json` sends every chat to one endpoint, review that destination. **Move into a provider** turns it into an explicit choice. Removing a provider deletes its key, headers and model entries. Affected chats need a different model.

:::gallery
![A configured API prompts you to choose a model.](/screens/b11-claude-chat.webp "frame")

![Tap the model under the intended provider. The list uses a simulated provider here.](/screens/b11-claude-picker.webp "frame")
:::

## Review a plan before editing

1. Start a new Claude Code chat in a practice project. Tap the sliders beside the model, then **Permissions → Plan**.
2. Ask **“Plan an update to the examples in README.md. Show which sections would change.”**
3. When **Review the plan** appears, read the proposal. Choose **Keep planning** and describe a correction if necessary.
4. To proceed with prompts for changes, choose **Approve · review each edit**. **Approve · auto-accept edits** lets Claude apply edits without pausing for each one.
5. Check the target path and proposed diff on every request. Choose **Allow** once or **Deny** with a note such as **“Keep the original command and change only its description.”** Inspect the result in the editor.

| Permissions | Effect |
| --- | --- |
| Manual | Ask before edits and commands, subject to existing rules |
| Accept edits | Apply file edits without asking |
| Plan | Explore and propose work without applying the project change |
| Auto | When available, Claude assesses actions and asks about risky ones |
| Don't ask | Deny operations that lack an existing grant instead of prompting |

**Don't ask** can explain a denied action with no prompt. Use **Manual** if you want to review it. **Auto** can disappear on a different model or custom provider.

### Add or remove a permission rule

Open **Settings → Agents → Claude Code → Permission rules**. Under **Add a rule**, enter an exact tool pattern such as `Bash(git status)`. Choose **Ask**, then **Add**. Look under **Always ask**. To remove it later, use its bin and confirm **Remove**.

**Deny** takes priority over **Ask**, then **Allow**. Review the displayed scope before saving a remembered grant. A shared project rule can affect collaborators. When available, **Sandbox commands** runs eligible shell commands with limited file access and no network. Commands inside it may run without asking.

![Choose Plan to review a proposal before editing. The list varies by model.](/screens/b11-claude-effort.webp "phone")

## Set thinking, effort and defaults

Tap the sliders beside the model. **Thinking** controls reasoning where supported. **Effort** adjusts how much work Claude puts into a response. Higher levels can use more of your limits. Custom providers can omit **Effort** and use their own budget. If a setting switches back, read the brief message explaining which option the CLI refused.

For future chats, open **Claude Code → Chat defaults**. Choose **Default model**, **Default effort**, **Thinking**, **Default permission mode** and **Output style** where offered. For **Dictation language**, enter a language code such as `en` and tap **Save**. The CLI shares its settings with terminal use on that machine.

**Account & CLI → Plan usage → Refresh usage** shows reported plan windows and reset times. **Context** in chat measures working memory. **Prompt cache** shows whether previous input may be reused. An estimated cost on a subscription is an API-price comparison. For custom models check the provider's dashboard.

:::gallery
![Defaults apply to new chats. Individual models can limit the effort choices.](/screens/b11-claude-defaults.webp "frame")

![A permission rule controls an action. Check its scope and whether sandboxing is available.](/screens/b11-claude-permissions.webp "frame")
:::

## Set project instructions and add tools

- **Memory → Instructions (CLAUDE.md)** lets you choose **All projects** or the current project name. Verify the path, enter a rule such as **“Use the examples already in this folder”** and tap **Save**. New chats read it immediately. Restart an existing chat to reload it.
- **Memory → Project notes** shows notes Claude saved while working. Inspect an entry before deleting it. AntiGem's shared [Agent memory](/docs/tools-and-extensions/agent-memory/) is a separate feature.
- **MCP servers** adds tools. Choose a preset or **Custom server**. Check **Available in** for personal, all-project or shared project scope. Avoid placing credentials in a shared `.mcp.json`. Wait for Claude to list the tools and start a fresh chat.
- **Plugins → Discover** searches marketplace catalogs. Review the source, install and check **Installed**. Add a trusted repository under **Marketplaces** if needed. Use **Skills** to import instructions from GitHub.
- **Advanced → Settings JSON** edits the CLI configuration directly. Save a private copy before editing. **Validate & save** checks the JSON format. If another edit arrived, preserve your draft and **Reload** before merging changes.

![Choose All projects or the named project before saving instructions.](/screens/b11-claude-memory.webp "frame")

## When Claude stops responding

### The small test passes but chat shows unsupported_beta

Open **Providers**, edit the same provider and choose **Advanced → Disable experimental betas** if it rejects optional beta fields. Save your changes. In the affected conversation open **⋮ → Restart chat** so the next message uses the new settings. First check whether the last request already did any work.

This switch can't add server support. In the example below, the test endpoint accepted a short Messages request but rejected the CLI's beta header or query options even after a restart. If the error persists, ask the service whether it supports that CLI's Messages requests. Provide the error and version without the key.

:::gallery
![This simulated endpoint rejected beta options in a chat, even after a short provider test had succeeded.](/screens/b11-claude-result.webp "phone")

![Look under Advanced for Disable experimental betas if your service rejects beta fields.](/screens/b11-claude-beta.webp "phone")
:::

### Other symptoms

- **No models loaded** — wait for Claude to start, then tap **Try again**. Check the correct account or saved provider models.
- **Provider error with a countdown** — read the reason and wait for the current retry. Check the key, model or rate limit before sending another copy.
- **The reply stopped after switching models** — a different provider can restart this chat and resend the whole conversation without cached input. Choose **Start a new chat with it** when you want to avoid sending old material to another service.
- **I can read a subagent but can't reply** — use **Subagents** in the sliders menu to inspect a worker. Continue in its parent conversation.
- **Claude process exited** — check the last completed tool, queue and changed files. Restart just that chat. If several agents are affected, open **Settings → About & help → Troubleshoot** and check the bridge. See [API errors and reconnection](/docs/agents/provider-errors/).
