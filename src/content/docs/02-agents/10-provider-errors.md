---
title: Fix API errors and reconnect an agent
sidebar: API errors and reconnection
description: Diagnose invalid keys, missing models, HTTP 400 to 503 errors, streaming timeouts, failed tools and chats that still use an old provider.
updated: 3.0.0-beta.11
aliases: ["401", "403", "404", "429", "rate limit", "invalid credentials", "provider error", "quota", "api errors", "no models", "invalid limit"]
---

Start by checking the last message that actually arrived. If a reply stopped after a file edit or command, inspect the file or output before sending the task again. The operation may have succeeded even when the final answer was lost.

For example, **invalid credentials** during model discovery means the service rejected this request before a chat began. A successful model list followed by a **429** on the first message points to a limit on generation. Check the response for a retry time before trying once more.

## Find where the request stopped

| What still works? | Where to look first |
| --- | --- |
| No agent can load a chat | **Settings → Connections** for the active host, then **Settings → About & help → Troubleshoot** for the bridge |
| Other agents reply, but one shows Offline | That agent's CLI page, installation output, account and server status |
| One provider works but another fails | The failing provider's **Connection**, URL, format, account, key and model ID |
| Model listing works but the first message fails | The request endpoint, model access, streaming support or unsupported options |
| Text works but attachments or edits fail | Model capabilities, mode, file location, permissions and tool connections |
| New chats work but an existing chat fails | The old session's saved provider, context, active requests and queue |
| Replies stop only with the screen off | **Settings → Battery & background**, Android power limits and the connection to the host |

A working terminal shows you can reach a shell. It cannot verify a provider key, a subscription or the agent's live conversation connection.

## Check the host before changing credentials

1. Tap the chat status dot. Read the affected agent's line and any specific error. If the app is still reconnecting, allow a moment for recovery.
2. Confirm where agents run. A model server on your computer can be unreachable from a phone or remote server even while the computer's browser can reach it.
3. If the bridge is offline, open **Settings → About & help → Troubleshoot**. Read the first failure. Reconnect to the same PC or remote server, or start the phone's server if prompted. Tap **Run again**.
4. If the bridge is reachable, check the agent's own CLI page and sign-in. A bridge security-token mismatch is separate from a rejected provider API key.
5. Once the agent is ready, try the same model in a fresh text-only conversation. Use **“Reply with OK. Don't use tools.”** This may count toward usage.

## Decode a provider error

An HTTP number is a clue. Read the text beside it to learn which service responded. These are common starting points for **provider** responses.

| Message | Checks in order |
| --- | --- |
| **400 Bad Request** or **422** | Check API format and exact model ID. Remove attachments and unsupported reasoning levels. For Claude Code, inspect thinking budget and beta headers. For Codex, verify the provider accepts Responses. |
| **401 Unauthorized** or **key rejected** | Check the selected provider and account. Use a current key issued for this service. Confirm the expected key header in Claude Code. Remove accidental spaces or a duplicated Bearer prefix. |
| **402** or **balance problem** | Check the provider account, billing project and available balance. A consumer subscription may be separate from this API. |
| **403 Forbidden** | Verify the account can use this model, project and endpoint. Check whether the service requires approval or a regional or organization policy applies. |
| **404** or **model not found** | Compare the complete URL with the [format table](/docs/agents/bring-your-own-models/). Look for a repeated path, wrong deployment name, removed model or display label used as an ID. |
| **413** or **context too long** | Remove large attachments and send a short draft. If only a long chat fails, save important details and compact or start another chat. Set the real context size for custom models. |
| **429** or **rate limit** | Read the provider's retry time and plan reset. Pause queued follow-ups, stop repeated tests and wait. Different models can share one limit. |
| **500**, **502**, **503** or **504** | Check the provider or gateway status. After active retries stop, try one short request. A local server can also fail while loading a model or run out of memory. |

For a network error with no HTTP status, check the address, port, network, DNS, VPN and whether the host is awake. If you see a certificate warning, verify the hostname, device time and certificate with the server operator before transmitting a key.

:::gallery
![An intentionally invalid test key stopped model discovery with HTTP 401.](/screens/b11-codex-401.webp "phone")

![After correcting the key, the simulator returned two choices. Only the selected ones are added.](/screens/b11-codex-fetch.webp "phone")
:::

## Fetch succeeds, but the chat fails

**Fetch** usually reads a catalog. The chat sends a different request to a model.

1. Confirm the saved entry has a selected model. In OpenCode check **Providers → Models** for a hidden provider or model.
2. Compare the actual API format. A server can list models and accept Chat Completions yet lack Responses. For Claude Code, check if the service implements Anthropic Messages.
3. In Codex or Claude Code, use **Test** beside that exact model. **Test connection** may choose the first one instead. Each test can use credits.
4. If the test works, open an empty chat and use the same model without files. If it fails only when the full agent sends a request, check streaming, tool calling, context length and optional fields with the service operator.
5. If text works but tools fail, try one small read in a practice project. Check the [agent's permission mode](/docs/agents/permissions/). Confirm the requested tool appears in the agent's own MCP server list. In OpenCode check **Tools** on the manual model.

**Fetch fails, but you know the model ID?** Some servers have no public catalog. Enter the exact ID by hand and tap **+**. In Claude Code, use **Show the raw response** and **Field mapping & pagination…** when a successful list response contains entries the app can't interpret. Never post the raw response without reviewing it.

**Why can Test work while chat fails?** The short test may contain only a question. A full chat can also send instructions, tool definitions, prior messages or reasoning options. In this example the simulator rejected a full request with `unsupported_operation` after accepting the short one. A gateway that implements only part of an API can behave this way. Check which request features it accepts, try a supported provider or adjust only the unsupported options. Replacing a working key is unlikely to help.

![This sample server accepted a short test but rejected a full Codex request. Check for unsupported request features.](/screens/b11-mock-reply.webp "phone")

## Reconnect without losing or repeating work

1. Open the original host, account, project and conversation. Check the latest messages, pending tool requests and output. Resolve any approval or question before retrying.
2. Inspect the message queue. A prompt waiting for delivery might send when the connection returns. Leave uncertain deliveries on hold until you know what the agent received.
3. Use the narrowest recovery that fits the failure.

| Agent | What to restart or refresh |
| --- | --- |
| [Claude Code](/docs/agents/claude-code/) | After an edit, choose **Restart idle chats now**. For one affected conversation use the sidebar chat menu → **Restart chat** after its reply ends. |
| [Codex](/docs/agents/codex/) | Try a new chat first. For stale provider settings choose **Restart Codex now** or **Account & CLI → Restart** once all Codex work is idle. For tools alone try **Retry MCP reload**. |
| [OpenCode](/docs/agents/opencode/) | Check **Your providers → Use this** for the correct account. **OpenCode CLI → Start OpenCode** starts a stopped server. **Restart OpenCode** interrupts ongoing replies and signs out paired browsers. |
| [Antigravity](/docs/agents/antigravity/) | Check **Google account**, **Saved accounts** and the hub status. Use **Check** for a pending login or **Retry** to reload a cloud conversation. For tools use **MCP Servers → Test & Refresh**. |
| [On-device](/docs/power-features/on-device-models/) | Check **Runtime → Engine** for a load failure. Try a smaller context or model, or CPU. No online provider key is required to generate an answer. |

4. Once connected, ask **“Review what has already changed and tell me what remains. Don't make any new changes.”** Compare the reply with the editor or Git diff. Resume only the missing work.

### OpenCode reports invalid_limit

This is a limit on one request, distinct from a rate limit. In the local example, the test model allowed fewer output tokens than the client requested. Checking the model's published output limit and matching the provider configuration fixed the error. If you don't control the endpoint, try a model with an appropriate limit or ask the provider which output limit it accepts. Do not invent a larger number in the model picker.

:::gallery
![This sample API rejected the generation limit.](/screens/b11-open-response.webp "phone")

![After matching the limit, the same request received a simulated response.](/screens/b11-open-success.webp "phone")
:::

## Slow model or stalled stream?

A **response timeout** limits waiting. It does not restore an expired login or grant access to a model.

- **Claude Code → Providers → Response timeout** is used by new and restarted Claude chats. A custom provider's request timeout can override it.
- **Codex → Providers → Response timeout** applies to custom endpoints with no explicit stream idle timeout. The built-in route has its own limit.
- **OpenCode → Providers → Response timeout** detects silence. Active thinking, tool calls and approval waits are separate. **Off** uses OpenCode's own timeout.
- A **Startup timeout** on an MCP server affects the tool server starting. It won't give the model longer to answer.

If a stream always dies at the same point, record the elapsed time and whether any tokens arrived. For a private gateway, ask its operator to check streaming support and idle limits.

## What to include when asking for help

Include the AntiGem version, Android version, agent and CLI version, local or remote host type, API format, model ID if shareable, exact error, and which stage passed. A useful example is **“Codex on this phone lists models. Responses Test returns 404. A new text-only chat fails too.”**

Use **Settings → About & help → Troubleshoot → Logs** to read the relevant section. Review any shared report for private names, addresses, paths and conversation text. Remove keys, sign-in links, authorization headers and account details. Never attach authentication files or chat backup archives. See [Get help](/docs/help/get-help/).
