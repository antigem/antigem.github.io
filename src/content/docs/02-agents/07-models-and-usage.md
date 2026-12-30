---
title: Choose a model, adjust thinking and check usage
sidebar: Models, thinking and usage
description: Find the right model and reasoning controls, read quotas and reply costs, inspect prompt caching and make room in a long conversation.
updated: 3.0.0-beta.11
aliases: ["change model", "model picker", "tokens", "context window", "change thinking", "reasoning effort", "model usage"]
---

Tap the **model name** beside the message box to change models. Tap the **sliders** beside it to change how the selected agent works. The options depend on the model, account and agent.

## Find a model

1. Start a new chat and choose an agent. A conversation keeps the agent it started with.
2. Tap the model name. If the picker offers provider filters, choose **All** first. Enter part of a model name or its exact ID in search.
3. Check the group above the result. The same model name may be available through more than one provider with different billing and tool support.
4. Tap the model. Check its name in the composer before sending. If the control is unavailable while a reply runs, wait for completion. Stop a reply only when you intend to interrupt it.
5. For faster access, open **Settings → Chat & navigation → Agent picker** and turn on **Show control chips above the message box**. Swipe the chips sideways for more. The sliders still open the full menu.

If Claude Code or Codex asks **Switch provider in this chat?**, consider **Start a new chat with it**. Continuing the old conversation can send earlier messages and file contents to the new provider and consume a large amount of its allowance.

## Change thinking or reasoning

Start with the model's default. For a quick rewrite, try a lower setting. For a difficult code review, try a higher one and compare the result, time and usage. Higher effort can spend more tokens without guaranteeing a correct answer.

| Agent | Open the sliders and choose | If the control is missing |
| --- | --- | --- |
| [Antigravity](/docs/agents/antigravity/) | **Thinking** and one of the available levels | Only models with multiple variants show levels. Let an active reply finish. |
| [Claude Code](/docs/agents/claude-code/) | **Thinking** for reasoning, **Effort** for depth | Effort depends on the model. For a custom API check the provider's thinking budget and model override. |
| [OpenCode](/docs/agents/opencode/) | **Effort** or **Thinking** | Some models always think. For a manual model, check its Reasoning capability and selected effort levels. |
| [Codex](/docs/agents/codex/) | **Reasoning** and a supported effort | Check the model's **Reasoning efforts** in the provider editor. With no levels selected it sends no reasoning setting. |
| [On-device](/docs/power-features/on-device-models/) | **Thinking** on a supporting model | Check which model is loaded. A text-only model may have no thinking switch. |

A model may supply a thinking summary, an activity indicator or no visible details. To copy a completed thinking section that appears in chat, expand its heading and long-press the text. **Select all** stays inside that section.

:::gallery
![The default Claude controls include Effort and Thinking when available.](/screens/b11-claude-chat-controls.webp "frame")

![This custom model offers Thinking without an effort menu.](/screens/b11-claude-features.webp "frame")
:::

## Which limit am I looking at?

- **Quota** is the allowance the provider reports for an account or group during a time window. When exhausted, check the reset time or account access.
- **Context** is how much material the model can use in a request. A long chat can fill this even with plenty of quota remaining.
- **Output limit** caps how much the model can generate in one response. If an answer ends early, check the stop reason before asking it to continue.
- **Cost** is a reported amount or estimate, when available. Use the account that served the model to check actual billing.

A **token** is a chunk of text the model processes. A message can use many more input tokens than you typed because the agent can include earlier messages, instructions and results from tools.

## Read quota groups and reset times

Open the model picker to inspect any usage bars. Read the words **left** and **used** beside a percentage. A model picker showing 65% left and a settings page showing 35% used can describe the same limit.

| Account | Where to look |
| --- | --- |
| Antigravity | Model groups in the picker. Models in the same group can share the same allowance. |
| Claude Code | **Settings → Agents → Claude Code → Account & CLI → Plan usage**. Refresh there for reported session and weekly windows. |
| Codex | **Settings → Agents → Codex → Usage limits**. Refresh the page for the account's current windows and resets. |
| OpenCode and custom APIs | The provider account that actually handled the request |
| On-device | Check the model's context and available device memory. There is no online plan meter for local generation. |

For Antigravity or Claude Code, open the sliders. **Shown in chat** chooses the **5h** or **7d** share beside the model when those windows are available. With multiple groups, expand **Edit quota groups** to find this choice. A model with no five-hour window can show its weekly share.

To correct an assignment, choose **Edit quota groups**, tap the group beside the model and select the corresponding limit. Choose **Automatic** to undo the override. This changes the display on this device. The provider still controls which requests count against each limit.

## Read the numbers under a reply

Open **Settings → Chat & navigation → Message details** and turn on **Show Message Stats**. Turn on **Show cost** to include a reported cost under the answer. Return to chat and tap the metrics underneath a completed reply to open **Reply details**.

| Field | What it tells you |
| --- | --- |
| Model and provider | Which model produced the reply. Use the copy icon for its full name. |
| Input tokens | What the agent sent, including context and other material |
| Cache read or Cache write | Input the service reused or stored for possible reuse |
| Output tokens | What the model produced, including any reported thinking portion |
| Total and Time | Usage across the reply and how long it took |
| Cost | The amount the agent reported when available. A subscription view can show an API-price estimate. |
| Stop reason and Permission mode | How generation ended and which mode the agent reported |
| API requests | The requests the agent made to complete the answer. Several calls can contribute to a single reply. |

If a task reads a file, runs a command and explains the result, the model may receive a separate request after each step. The footer total covers the reply. **Context** reflects the latest request. Avoid adding the **Thinking (part of output)** line to output tokens again.

Some models provide estimates or omit totals. A missing price or usage report is not a promise of free service. Keep request identifiers and project details private when sharing a screenshot.

## Check prompt caching

Open **Prompt cache** from the sliders when offered. A cache read means some earlier input was reused. A write means input was stored for possible reuse. A provider can use different pricing for each.

- **Expiry unknown** means the app lacks enough timing information to estimate when reuse ends.
- A countdown is an estimate from the last request. Reopening the conversation doesn't reset it.
- **Likely expired** means a future request may need to process the same material again.
- **Unavailable** can mean the model has provided no cache report for this chat.

## Make space in a long chat

1. Tap **Context** in the sliders or the chip above the message box. Check used tokens and the model's window. If the reading says **Waiting**, send a short message first or wait for usage after compaction.
2. Preserve any exact instructions, paths and unfinished steps separately. A summary can lose details.
3. Wait for the current response to finish. If available, choose **Compact now** or **Compact** and review the prompt. In Codex or Claude Code, look for `/compact` in the slash menu.
4. Wait for the summary to finish. The meter can update only after the next request. Ask **“What is our remaining task? Don't change files.”** Correct any missing details before continuing.

If the model no longer accepts the conversation, start a new chat with a concise summary and only the files you need. Compaction helps with context size. It cannot restore an exhausted account allowance.

## Why is a model missing?

Clear search and provider filters, then check the active agent, host and account. For OpenCode, inspect **Providers → Models**. For Claude Code and Codex, verify the provider entry contains a saved model ID. For On-device, finish the download and choose a supported engine. If the model is present but fails when selected, use [API errors and reconnection](/docs/agents/provider-errors/).
