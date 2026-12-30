---
title: Connect an API key or a model server
sidebar: API setup
description: Choose the right API format, enter the correct base URL, add a model and check the first response in Claude Code, Codex or OpenCode.
updated: 3.0.0-beta.11
aliases: ["api", "api setup", "api key", "api keys", "add provider", "custom models", "byok", "base url", "openrouter"]
---

A provider runs a model for you. An **API key** lets your agent use that provider's account. A **base URL** tells the agent where to send requests. A **model ID** tells the service which model to run. You need all three for most hosted APIs.

If you already have a supported subscription, check the [sign-in options](/docs/agents/overview/) first. A plan login and a separately billed API account can have different limits, even when the same company offers both.

## Pick the right agent for the API

Look in the provider's setup instructions for the **request format** or the end of the example address. A claim of “OpenAI compatibility” alone won't tell you whether the service accepts Responses or Chat Completions.

| The provider accepts | Choose this route |
| --- | --- |
| Chat Completions, ending in `/chat/completions` | [OpenCode](/docs/agents/opencode/) → **Providers → Manual → Add manually → OpenAI-compatible** |
| Responses, ending in `/responses` | [Codex](/docs/agents/codex/) → **Providers → Add a provider**, or OpenCode's **OpenAI Responses** |
| Anthropic Messages, ending in `/messages` | [Claude Code](/docs/agents/claude-code/) → **Providers → Add a provider**, or OpenCode's **Anthropic** |
| A service with its own sign-in methods | **OpenCode → Providers → Connect**, then search for the service |
| Your own PC serves a compatible model | [Connect a PC model server](/docs/guides/local-models-on-your-pc/) |
| A downloaded `.litertlm` model file | [On-device → Models](/docs/power-features/on-device-models/) |

For [Antigravity](/docs/agents/antigravity/), use **Google account → Sign in with Google**. Its model list comes from that account.

## Get the connection details

1. Open your provider's official dashboard. Choose the intended account or project and check its billing and spending limits. For a company service, ask the administrator which gateway and models you may use.
2. Find its API key or access token page. Create a key for this use with the least access the provider offers. Save it privately. An access code for signing into a website is a different credential.
3. Copy the provider's example request address and model ID. Keep any required organization or API version settings handy. If there is a separate model-list address, copy that too.
4. Check **Settings → Connections** in AntiGem. The **agent host** must be able to reach the API. On a remote host, `localhost` points to that remote host. Entering your phone's local address there can direct the request to the wrong machine.
5. In **Settings → Agents**, open the agent you chose. Install its CLI first. If its page is missing, return to **Manage agents**, enable it and apply the restart after other work finishes.

> [!WARNING]
> Enter the key only in the provider's credential field on a host you trust. A provider can receive your instructions, conversation history, file contents and tool results. Review the destination before tapping Fetch or Test. Keep keys out of URLs, chat messages, sample projects, shared configuration and screenshots.

## Work out the base URL

The following are illustrative addresses. Replace `example.com` with the service's actual endpoint. Keep any provider-specific path before the operation.

| Full request address | Agent and format | Enter in Base URL |
| --- | --- | --- |
| `https://example.com/v1/chat/completions` | OpenCode, OpenAI-compatible | `https://example.com/v1` |
| `https://example.com/team/v1/responses` | Codex or OpenCode, Responses | `https://example.com/team/v1` |
| `https://example.com/api/v1/messages` | Claude Code | `https://example.com/api` |
| `https://example.com/api/v1/messages` | OpenCode, Anthropic | `https://example.com/api/v1` |

The last two rows lead to the same URL. **Claude Code adds `/v1/messages`**. OpenCode adds `/messages`. A repeated `/v1/v1` is a common reason an otherwise valid key returns HTTP 404.

![The advanced settings here belong to Claude Code. Change a thinking budget only if the provider accepts it.](/screens/b11-claude-advanced.webp "frame")

## Enter one model and test it

### OpenCode

1. Use **Providers → Connect** if the service appears there. Pick its API key method, paste the key, tap **Connect** and check **Your providers**.
2. For a custom address, choose **Providers → Manual → Add manually**. Enter a name, select the matching format, then enter the base URL and optional key.
3. Tap **Fetch from endpoint**. Keep one supported model selected, or enter an exact ID and tap **+**. Check **Images**, **Reasoning** and **Tools** according to the model's actual capabilities. Tap **Save**.
4. In a new OpenCode chat choose the model and try a short prompt. See [OpenCode setup](/docs/agents/opencode/) for browser login, switching accounts and hidden models.

### Codex

1. Under **Providers → Add a provider**, pick a preset or **+ Custom**. Enter a name, the Responses base URL and key in **Connection**.
2. In **Models**, use **Fetch from the endpoint**, pick a model and tap **Add** with the count. If listing is unsupported, type the model ID and tap **+**.
3. Edit that model to check context size, image support and supported reasoning efforts. Tap **Test** beside it and read the result. The request can use paid tokens.
4. Tap **Save**. In a new Codex chat choose the model under its provider name. [Codex setup](/docs/agents/codex/) also covers server environment keys, model overrides and restarting existing sessions.

### Claude Code

1. Under **Providers → Add a provider**, choose a preset or **+ Custom**. Enter the **Connection** fields. Match **How the key is sent** to the service's required **Bearer token** or **x-api-key header**.
2. In **Models**, enter the complete **Models URL** if available and tap **Fetch the provider's list**. Select and add the model, or enter the ID by hand and tap **+**.
3. Use **Test** for the specific model. This can use paid tokens. Save the provider and start a new Claude Code chat on its model.
4. See [Claude Code setup](/docs/agents/claude-code/) for field mapping, pagination, thinking budgets and restarting idle chats.

## Verify text, tools and images separately

1. **Text.** Ask **“Reply with only the word ready. Don't use tools.”** If you get an error, record the model ID, format and error code. Leave out keys and headers.
2. **File reading.** Create a small text file in a practice project with a unique sentence. Open a new chat in that project. Choose a mode that allows reading and ask for the sentence without mentioning its contents. Expand the steps to confirm the agent actually read it.
3. **Images.** If the model accepts pictures, attach a harmless screenshot with no personal data and ask which button appears. A model can pass a text check and still reject an image.
4. **Edits.** If you intend to edit with this model, use a disposable project. Request a one-line change and inspect the diff and any approval prompt. Check the file afterward.

Model discovery, a short test request and a full tool-using chat exercise different parts of the connection. If one stage fails, use [API errors and reconnection](/docs/agents/provider-errors/) to isolate it.

## Change a key or remove a provider

Finish active work, open the saved provider and replace the key. Check the base address again. Save the change and test a new chat before reopening an existing one. For Claude Code, restart the affected chat if it still uses old settings. For Codex, restarting the server interrupts all active Codex replies. In OpenCode, confirm which account is **in use**.

Removing a saved entry can strand chats using its models. Save important results first. If a key was exposed, revoke it in the provider's dashboard and replace it everywhere you used it. Deleting its entry on one device cannot revoke copies elsewhere.
