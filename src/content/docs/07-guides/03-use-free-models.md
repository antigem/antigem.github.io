---
title: Try a free model
sidebar: Free models
description: Find a model marked free in OpenCode, use a provider's free tier or download an offline model. Check limits before sending a project.
updated: 3.0.0-beta.11
---

Start with a text question in a new chat. Free model availability changes and providers can apply rate limits. A model that costs nothing per request can still send your messages to an online service.

## Try OpenCode without signing in

1. Open **Settings → Agents → Manage agents**. Enable **OpenCode**. If you changed the selection, finish active work, then tap **Apply and restart app → Restart app**.
2. In **Settings → Agents → OpenCode → OpenCode CLI**, choose **Install OpenCode** if needed. Wait for a version and tap **Start OpenCode** if offered.
3. Start a new **OpenCode** chat. Tap the model name near the message box. Clear any search and provider filter. Look for a model marked **free** in OpenCode's list.
4. Select that model. Keep this first draft free of sensitive files. Send **“Explain the word ‘repository’ in two sentences. Don't use tools.”**
5. If the answer arrives, try a practice folder in a new chat. Choose **Mode → Plan** in the sliders, then **Permissions → Ask first**. Ask the model to summarize a small sample README. Check for an actual file-reading step.

If nothing is marked free, look in **OpenCode → Providers → Models** for a disabled provider or hidden models. A request for a paid key can mean you selected a model from another group. Return to the picker and verify the provider before proceeding.

![OpenCode's Models group lets you hide or show individual models. Availability can change.](/screens/b11-open-free.webp "phone")

## Use a free tier that requires a key

Some services list both paid and free models. Check the chosen model's current price, tool support, account terms and limits with the service first. A provider sign-in or an API key by itself doesn't make a model free.

- In **OpenCode → Providers → Connect**, select the service, enter its key using the method offered and tap **Connect**. Look for the provider under **Your providers**. Select the intended free model in a new chat.
- For an existing [Claude Code](/docs/agents/claude-code/) installation, open **Settings → Agents → Claude Code → Providers → Add a provider → + OpenRouter**. If the entry already exists, edit it. Enter your key in **Connection**. Under **Models**, keep **Only free models that can call tools** on, tap **Fetch the provider's list**, select one model and add it. **Save**, then choose that provider's model in a fresh chat.

If an endpoint offers **Test connection**, the test sends a real request. Verify which model it will use. Changing a long conversation to another provider can send the full conversation again and use that provider's allowance.

## Prefer a downloaded model?

With local Termux active and sufficient storage and RAM, follow [On-device models](/docs/power-features/on-device-models/). Once downloaded, a model can answer offline without a per-request provider bill. It has no project-editing or shell tools. Downloads can consume several gigabytes of mobile data.

## When the free option stops working

- **Rate limit or HTTP 429** — wait for the provider's reset or retry time. Check the last reply before sending again.
- **No answer from the model** — try a short, attachment-free request after checking for pending approvals. Try another explicitly free model if one is available.
- **Answers questions but never edits** — check for tool support, an accessible project and Build mode. Plan mode is for reviewing and planning.
- **Payment or credit error** — stop retrying, verify the exact provider and model and inspect the account's usage. Choose a free option you can confirm.

See [Connect a provider](/docs/agents/bring-your-own-models/) for the difference between a subscription, API key and local server.
