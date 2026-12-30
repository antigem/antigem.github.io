---
title: Connect to a model running on your PC
sidebar: Local PC models
description: Add an Ollama, LM Studio or compatible model server to OpenCode, select a model and diagnose which machine cannot reach it.
updated: 3.0.0-beta.11
---

This guide keeps OpenCode and your project on their current host. Your PC runs the model and receives requests from OpenCode. If you want the agent and project files to live on the PC too, see [Connect to PC](/docs/power-features/connect-to-pc/).

## Prepare a model on the computer

1. Open your chosen model server, such as Ollama or LM Studio. Download a model that fits the computer's memory. If you want the agent to read files or edit code, choose one with tool calling.
2. Ask a small question in the PC application first. Confirm the model returns a reply on that machine.
3. Start its local API service. Find the **API format**, **base URL**, **port** and **model ID** in the server's own connection information. Use the API port, which may differ from the web interface port.
4. In AntiGem, open **Settings → Connections**. Check where OpenCode runs before choosing an address.

## Choose an address OpenCode can reach

| Where OpenCode runs | Which address to use |
| --- | --- |
| On the same computer as the model | The loopback address shown on the computer, such as `http://127.0.0.1:11434/v1` |
| On the phone | A private network address of the computer that the phone can reach |
| On a remote server | An address reachable from that server through an authorized private connection |

`localhost` and `127.0.0.1` always point back to the machine using the address. If OpenCode runs on the phone, either address points to the phone.

For two different machines, keep both on a trusted network. Enable access on the PC's private network interface for the model service if needed. Limit incoming access to the device that will use it and enable authentication where offered. Keep the service off the public internet. Never forward the port through your router just to connect from the same Wi-Fi.

For example, suppose the PC's private address is `192.168.1.20`. If the server reports port 11434 and an OpenAI-compatible API under `/v1`, use `http://192.168.1.20:11434/v1`. A server reporting port 1234 would use `http://192.168.1.20:1234/v1`. These examples illustrate the address format. Use your actual server address and secure transport for private information or credentials.

## Add the model in AntiGem

1. Install and start [OpenCode](/docs/agents/opencode/) if necessary. Open **Settings → Agents → OpenCode → Providers → Manual → Add manually**.
2. Enter a name such as **Desk PC**. For an API serving `/v1/chat/completions`, pick **OpenAI-compatible**. For `/v1/responses`, pick **OpenAI Responses**.
3. Enter the base address through `/v1`. Leave **API key** blank only if the server accepts unauthenticated requests in your setup.
4. Tap **Fetch from endpoint**. Keep one model selected. If the server has no catalog, type its exact ID and tap **+**.
5. Check **Tools**, **Images** and **Reasoning** against the selected model. Leave unsupported capabilities off. Tap **Save**.
6. Start a new **OpenCode** chat. Tap the model name and choose the model under **Desk PC**. Ask **“Reply with one short sentence about rain. Don't use tools.”** Check the server's activity on the PC to confirm it received the request.
7. For a tool-capable model, start another chat with a practice project. Choose **Mode → Plan**, **Permissions → Ask first** and request a summary of one small file. Check the reading step and the answer.

For a Responses model you can also use **Settings → Agents → Codex → Providers → Add a provider**. Choose **+ Ollama**, **+ LM Studio** or **+ Custom**. Replace the preset's loopback address when the server is on another machine. Follow [Codex's API steps](/docs/agents/codex/) to test and save the model.

![Set the API format and use the address reachable from the host that runs OpenCode.](/screens/b11-opencode-manual.webp "frame")

## Fix connection and performance issues

| What happens | Next check |
| --- | --- |
| No request appears on the PC | Confirm OpenCode's host, PC address, port, network and whether the PC is asleep. Some guest networks isolate devices. |
| Connection refused | Confirm the service is running on the selected port and accepts connections from the intended interface. Check the firewall rule for this device. |
| HTTP 404 | Compare the full endpoint with the [API format table](/docs/agents/bring-your-own-models/). Remove any repeated path. |
| No models returned | Make sure a model has finished downloading on the computer. Verify the model-list route or add the exact ID manually. |
| First reply takes a long time | Watch whether the PC is still loading the model. Try a smaller model. If loading is the only delay, adjust the provider's request timeout. |
| Text works but edits fail | Verify the model implements tools and that OpenCode's **Tools** capability is enabled. Switch from Plan to Build for an intentional edit. |
| It worked yesterday | Check whether the PC received a new network address. Edit the saved provider with its pencil, save and try a new chat. |

When finished, let the last request complete. Stop the PC model service or restore its local-only access if you no longer need remote connections. Closing the Android chat alone leaves the PC service running.
