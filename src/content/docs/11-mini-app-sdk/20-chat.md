---
title: Prepare a chat draft or ask for a reply
sidebar: Chat access
description: Wire a button to AntiGem.chat.draft or AntiGem.chat.ask, handle cancellation and keep the user in control of what reaches the agent and the app.
updated: 3.0.0-beta.11
---

A Mini App can propose a draft for the user to send, or request a text answer from an eligible open conversation. They are separate actions and permissions. Neither provides a transcript-reading API.

| Method | User-facing permission | Result |
| --- | --- | --- |
| `AntiGem.chat.draft({prompt, files})` | **Prepare chat drafts** | Resolves to `true` when the draft is handed to AntiGem for review. The user chooses the conversation and sends it. |
| `AntiGem.chat.ask(prompt)` | **Request an agent reply** | Resolves to the answer text only after **Ask once** and a separate **Share reply** decision |

Use a draft for files, approval-dependent actions or a conversation the user needs to choose. Use a question for a brief text response the person wants to bring back into the current Mini App. Online agent requests can consume paid usage.

## Declare only the capability you need

The following example uses both so you can compare them. Remove the unused permission and button in a real app.

```json
{
  "manifest_version": 1,
  "id": "com.example.chatdemo",
  "name": "Chat demo",
  "version": "1.0.0",
  "permissions": {
    "chat.draft": true,
    "chat.ask": true
  }
}
```

In **index.html**, provide separate buttons and show what will be requested. Put the script after the controls.

```html
<label for="question">Question</label>
<textarea id="question" maxlength="12000">What is the next step in this chat?</textarea>
<button type="button" id="draft">Prepare a draft</button>
<button type="button" id="ask">Ask the open chat</button>
<p id="result" role="status"></p>
<script type="module" src="app.js"></script>
```

In **app.js**, call each method directly from a tap on the visible page. The permission prompt or a slow operation can use up the current gesture, so ask the user to tap again after granting a missing permission.

```js
const question = document.querySelector('#question')
const result = document.querySelector('#result')
const draft = document.querySelector('#draft')
const ask = document.querySelector('#ask')

async function submit(kind) {
  const prompt = question.value.trim()
  if (!prompt) {
    result.textContent = 'Enter a question first.'
    return
  }
  draft.disabled = ask.disabled = true
  const permission = 'chat.' + kind
  try {
    if (AntiGem.permissions.query(permission) !== 'granted') {
      const state = await AntiGem.permissions.request(permission)
      result.textContent = state === 'granted'
        ? 'Permission granted. Tap the button again to continue.'
        : 'You can continue without chat access.'
      return
    }
    if (kind === 'draft') {
      await AntiGem.chat.draft({ prompt, files: [] })
      result.textContent = 'Draft handed to AntiGem for review.'
    } else {
      result.textContent = await AntiGem.chat.ask(prompt)
    }
  } catch (error) {
    result.textContent = error.name === 'AbortError'
      ? 'No reply was shared.'
      : error.name + ' — ' + error.message
  } finally {
    draft.disabled = ask.disabled = false
  }
}

draft.onclick = () => submit('draft')
ask.onclick = () => submit('ask')
```

Treat a reply as untrusted text. Use `textContent` and avoid executing returned instructions or HTML. Explain any planned storage or onward sharing before the user releases an answer.

## Draft limits and file access

- Use up to 12,000 characters and eight readable local files. Supply at least one file or some text. Example for a file your app already created: `AntiGem.chat.draft({prompt: 'Explain this chart', files: ['data/chart.png']})`.
- A URL cannot substitute for a file. Shared or external folders still need the appropriate [file permissions](./12-files.md). Check that each file exists before offering the button.
- The user sees the proposed message and filenames, then chooses **Choose chat** and reviews the destination. A successful handoff does not tell the Mini App whether delivery happened.
- **InvalidStateError** can mean a previous Android share is pending. Finish or dismiss it before preparing another draft.

## Ask limits and privacy

1. Open an existing supported Antigravity hub, Claude Code, OpenCode or Codex conversation. For Codex, finish or clear any existing side conversation first.
2. Return to the visible Mini App. Tap its question button, verify the agent, model, chat and prompt, then choose **Ask once** only if appropriate.
3. Stay on the page. **Stop request** cancels the wait. The two-minute timeout, a different page, a changed conversation or another active request can prevent delivery.
4. Read the result in the native review dialog. Choose **Share reply** to release the text to JavaScript. A user can decline even after the agent has answered. Model usage may already have occurred.

Each question is text only, with a maximum of 12,000 characters. One request may be outstanding on a page. AntiGem limits approved questions to five per Mini App in ten minutes. A reply above 32,000 characters cannot be handed back.

Codex uses a separate read-only side conversation. If the task requires approval, it stops. Offer a draft as a separate user action. Do not automatically resubmit the question or silently change the destination.

## Handle failures

| Error | How to recover |
| --- | --- |
| NotAllowedError | Check the permission, visible focused page, recent tap and pending requests. Offer a reviewed draft when tools are required. |
| NotSupportedError | Ask the user to open a supported conversation or prepare a draft instead. |
| TypeError or NotFoundError | Check prompt length, file count and local file availability. |
| AbortError | The user declined, left the page, changed chats or the reply was too long. Return to the form. |
| TimeoutError or OperationError | Show the failure and let the user decide whether to try again. |
| QuotaExceededError | Wait until the request limit allows another question. |

To revise permissions, long-press the Mini App in the grid and open **App info**. Chat actions require a visible page. They cannot run from a scheduled task or worker.
