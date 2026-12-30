---
title: Set up and use OpenCode
sidebar: OpenCode
description: Try a free model, connect an account or add an API by hand. Switch Plan and Build, choose reasoning, pair a browser and fix missing models.
updated: 3.0.0-beta.11
aliases: ["opencode setup", "open code api", "opencode key", "custom provider"]
---

OpenCode is a coding agent that can work with different model providers. Choose it if you want to use a provider subscription, an API key or a model you run yourself. Its own server manages the chats. You can switch models without installing a separate agent for each one.

## Install and start OpenCode

![Install the program before looking for models.](/screens/b11-opencode-start.webp "phone")

1. Open **Settings → Agents → OpenCode → OpenCode CLI**. If OpenCode is missing, [enable it first](/docs/agents/overview/).
2. Check which machine is shown. Tap **Install OpenCode** if offered. Leave space for the download and unpacked program. Let the install finish and check the log for errors.
3. Tap **Start OpenCode** if offered. A version and **server running** indicate that the program started.
4. Start a new **OpenCode** chat. Tap the model name. If a model marked **free** is available, select it and ask **“Give me a one-sentence example of a good commit message. Don't use tools.”** Otherwise follow one of the connection routes below.

A working server can still have no usable models. The provider and model determine which requests succeed and which account is charged.

:::gallery
![Use Install OpenCode on the intended host.](/screens/b11-open-cli.webp "frame")

![Look for Ready and server running at the top. The program version can differ on your device.](/screens/b11-open-installed.webp "phone")
:::

## Connect a listed provider

For a worked example, see [set up OpenRouter](./08-bring-your-own-models.md#openrouter-with-opencode).

Open **Settings → Agents → OpenCode → Providers → Connect**. Choose a tile or open the full provider list and search by name. Available methods depend on the provider and the installed OpenCode version.

| The form offers | How to finish |
| --- | --- |
| API key | Paste the key into **API key** and tap **Connect**. Check any replacement warning. Some providers keep one key on this server. |
| Sign in in a browser | Choose the method, enter any requested details and tap **Start sign-in**. Open the page, approve the account and return to the app. |
| AntiGem shows a code | Tap **Copy code & open sign-in page**. Enter the code on the provider's page and wait for AntiGem to finish. |
| The provider gives you a code | Return to AntiGem, paste it into **Code from the provider** and tap **Submit code**. |
| A browser address is requested | Complete sign-in. If the browser lands on a local page it can't open, copy the entire returned address into **After you sign in** and tap **Finish sign-in**. Only do this when the same sign-in sheet asks for it. |
| Existing credentials on this machine | Choose **Use the server's login**. Verify the intended account is already configured on the machine running OpenCode. |

Keep browser return addresses, codes and keys private. If a sign-in expires, start a new attempt. **Other ways** returns to the available methods when a provider has several.

Once connected, check **Your providers**. Start a new chat and choose a model from that provider to try a short request. Connecting an account doesn't automatically select its model.

### Switch, rename or disconnect an account

1. Under **Your providers**, open the provider. Tap **Add account** when available. Use **Account name** to distinguish personal and work accounts.
2. Tap **Use this** beside the desired account. Check for **in use** before sending. Rename an entry if two look alike.
3. To remove a saved connection, choose the disconnect action on the intended account and review its name. Disconnecting removes the saved account from OpenCode on this server. Manage any subscription or API key separately with the provider.

### Show only the models you use

In **Providers → Models**, turn on a provider and tap it to see its models. Search and enable the individual models you want. **All on** and **All off** apply to the provider's list. Hiding a model clears clutter from the picker while keeping the connection.

![The Connect list shows supported account choices. Scroll down to Manual for your own endpoint.](/screens/b11-open-manual.webp "frame")

## Add a custom API or local server

Use **Manual** for a gateway or server that has a specific address. Ask the operator for the API format, model ID and base URL. A model's display name on a website may differ from its API ID.

1. Open **Settings → Agents → OpenCode → Providers → Manual → Add manually**.
2. Give the connection a **Name** you will recognize in the picker. Choose the correct API format using the table below.
3. Enter **Base URL** including `https://` and any required path. Use an address reachable from the machine running OpenCode. For the examples below, the sample base is `https://example.com/v1`. Replace it with your server's address.
4. Enter the provider's key in **API key**. Leave it blank for a local server that requires no key. You can leave **Request timeout, seconds** blank initially.
5. Tap **Fetch from endpoint**. If the list is unavailable, type the exact model ID under **Add a model id by hand** and tap **+**.
6. Review the selected rows. A new empty list can select every fetched model. Clear the search, choose **All** and tap **Select none** if necessary. Then search for and tick just the model you need. **Added** shows what will be saved.
7. Check the capabilities below, then tap **Save**. The button needs a name, base URL and at least one selected model.
8. Start a new **OpenCode** chat. Tap the model name and choose your provider's model. Send a short text question first. Check the provider identity before attaching files or requesting edits.

| Choose in OpenCode | For a server that accepts |
| --- | --- |
| OpenAI-compatible | `https://example.com/v1/chat/completions` |
| OpenAI Responses | `https://example.com/v1/responses` |
| Anthropic | `https://example.com/v1/messages` |

The editor appends the operation to your base. **Fetch from endpoint** requests `/models`. A successful fetch confirms model discovery only. See [API setup by format](/docs/agents/bring-your-own-models/) for the different base URL used by Claude Code.

### Why do Images, Reasoning and Tools matter?

- **Images** lets the chat include pictures. Enable it only for a model that accepts them.
- **Reasoning** describes thinking support. Choose only the effort levels your server accepts if the editor offers them. Some models always think.
- **Tools** lets OpenCode ask the model to use actions such as reading or editing files. A plain text model can still answer questions with this off.

Fetching can fill in these capabilities from the endpoint or a model catalog. Verify them with the provider. Turning on a switch cannot add a missing capability to a model.

To change a manual entry, tap its pencil. If the key field says a blank keeps the saved value, enter a new key only to replace it. Review the destination before fetching again. The bin removes that manual provider.

:::gallery
![Pick the correct API type first. The required base address depends on that choice.](/screens/b11-opencode-manual.webp "frame")

![This local demonstration returned two models. Only one is selected. Match the capability switches to your actual model.](/screens/b11-open-choice-off.webp "phone")
:::

## Plan a change, then make it

1. Start a new chat with a practice project. Open the sliders beside the model and select **Mode → Plan**. This mode can inspect and plan without changing files.
2. Select **Permissions → Ask first**. Send **“Read README.md and suggest a clearer opening paragraph. Wait for me to approve it.”**
3. Review the suggested text. If you want it applied, set **Mode → Build** and ask **“Replace only the opening paragraph with the proposed text.”** Mode changes apply to the next message.
4. Check the requested path and edit. **Allow** permits the request once. **Always allow** can remember the displayed action for this project. **Deny** lets you send a correction. Verify the finished change in the editor.

**Settings → Agents → OpenCode → Permissions → Agent for new chats** sets the starting mode. A configured OpenCode agent can appear alongside Build and Plan. These are roles inside OpenCode.

**Permissions** in chat controls what OpenCode asks to do. **Ask first** allows reading the project and prompts for commands, file changes and web access. **Allow all** lets them run without a prompt. **OpenCode rules** follows its configuration and may allow many operations automatically. Changes also affect new chats.

![Choose an approval policy and set the mode for new chats separately.](/screens/b11-open-rules.webp "frame")

:::gallery
![Mode, Permissions and Thinking are separate controls.](/screens/b11-open-chat-controls.webp "frame")

![Choose Build or Plan for this draft.](/screens/b11-open-modes.webp "phone")

![Ask first gives you a chance to review an action.](/screens/b11-open-approvals.webp "phone")
:::

## Adjust effort and connect tools

Open the sliders and look for **Effort** or **Thinking**. Try the default first. If tapping **Thinking** says the model always thinks, choose a different model to turn that behavior off. A missing level can also mean the custom model's capabilities need updating.

For a tool such as AntiGem's browser, open **Settings → Agents → OpenCode → MCP servers → Quick presets → Browser**. Save it, open a new chat and check the server's connection. Use **Skills** for instructions that help OpenCode perform a particular job. Skills cannot grant tool access.

![The example model always thinks. A visible indicator does not guarantee there is an off switch.](/screens/b11-open-think.webp "phone")

## Open the same chat in a browser

Tap the sliders and choose **Browser**. **In the app's browser** opens the current chat. **In your browser** opens OpenCode's home page. If OpenCode runs on another machine, use **Copy the link** and open it on that machine.

A link can sign someone in once within five minutes and gives access to OpenCode's chats and tools, including the terminal. Keep it private. To sign out all paired browsers, let active replies finish and use **OpenCode CLI → Restart OpenCode**. This interrupts running replies.

## Troubleshooting

| Symptom | Try this |
| --- | --- |
| No models or all models turned off | Reopen **Providers → Models**. Enable the provider and individual models, then clear model picker filters. For a manual API, reopen the pencil and check **Added**. |
| The endpoint listed no models | Check the base path and API format. If the server doesn't implement model listing, add one valid ID by hand. |
| No answer from the model | Check for an approval or tool in progress. Try a short request in a fresh chat and compare another model. If the server genuinely needs more time, adjust **Providers → Response timeout**. |
| A slow model times out during startup | Set **Request timeout, seconds** for just that manual provider. Use at least 10 seconds for a custom value. A blank field uses the default. |
| The model replies but won't edit | Check **Build**, the project path, the model's **Tools** capability and outstanding permissions. Test with a harmless read request. |
| Browser pairing fails | Get a fresh link. Check that OpenCode allows pairing and the IDE bridge is current. Try the app's browser if Android has no default browser. |
| OpenCode stays offline | Reconnect the host, check **OpenCode CLI** for errors and tap **Start OpenCode** if offered. After saving work, try **Restart OpenCode**. For several offline agents, open **Settings → About & help → Troubleshoot**. |

**Response timeout** tracks silence from the model. Active streaming, thinking, tools and approval waits don't count. **Off** uses OpenCode's own timeout. See [API errors and reconnection](/docs/agents/provider-errors/) for rejected credentials, wrong routes and interrupted replies.
