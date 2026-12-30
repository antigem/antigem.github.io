---
title: "Queue a follow-up or save a message offline"
sidebar: "Queue & offline messages"
description: "Control when the next message goes out, send a correction early and recover an unsent message after a disconnect."
updated: 3.0.0-beta.11
aliases: ["message queue", "offline messages", "queued message", "send automatically", "queue"]
---

A **queue** holds messages for later. Type a follow-up while an agent replies and look at the button on the right of the message box. **Add to queue** saves the follow-up in AntiGem. **Send** can deliver it to the agent immediately, depending on the agent and your settings.

![Choose when to send, whether to keep queued items after a restart and when to pause.](/screens/b11-queue.webp "frame")

## Queue the next question

1. Open **Settings → Chat & navigation → Message queue**. Turn on **Enable message queue**. To decide yourself when each message goes out, turn off **Send automatically**.
2. While the agent is working, type a follow-up such as “Summarize those findings in three bullets.” Tap **Add to queue**.
3. Look for the queued message count above the message box. Tap it to expand the list. Your queued message should appear there.
4. In **Manual**, wait until the agent finishes and tap **↑** beside the message. In **Auto**, leave the chat selected. AntiGem can send one follow-up after each reply.

When you turn the queue off, agents use their own follow-up behavior. A separate list can still appear if the agent itself has already accepted a message.

### Edit, reorder or delete a waiting message

- Tap the text or pencil, edit the wording and **Save**. You can change an attachment by removing the waiting item and preparing a new one with the original file.
- Drag the handle to change the order. With TalkBack use **Move up** or **Move down**.
- Tap **Auto** or **Manual** on a regular queue to switch that chat's delivery mode. In automatic mode, **Pause** holds later messages and **Resume queue** releases them.
- **×** removes a waiting item. **Queue options → Clear queue → Delete** removes all waiting items. A message already being sent can still arrive.

### Adjust automatic delivery

In **Settings → Chat & navigation → Message queue**, **Delay before sending** gives you time to pause or edit the next item. The initial delay is one second. Keep **Pause after an error** and **Pause when I stop a reply** on to inspect the result before continuing. **Keep queued messages after restart** saves them on this device. Restored queues start paused for review.

:::gallery
![The queue button appears beside Stop while the agent works.](/screens/b11-queue-send.webp "phone")

![A paused queue keeps its message after the reply ends. Edit it with the pencil or remove it with the cross.](/screens/b11-queue-idle.webp "phone")

![Check the revised message before saving it back into the queue.](/screens/b11-queue-return.webp "phone")
:::

## Send a correction early

Tap **↑** beside the correction only when you're ready for it to go out. The result depends on the active turn.

- **Codex** can use a regular follow-up during the reply. To send future corrections directly from the message box, open **Message queue → When sending while Codex replies → Steer the current turn**. Choose **Queue for the next turn** to wait by default. An already running action may finish first.
- **Antigravity** can take a message at its next step. An item already in Antigravity's own queue may also have an **↑**. Wait for the current tool and check the conversation. If AntiGem warns that the original may still be queued, verify what arrived before choosing **Remove queued copy**.
- **Stop and send** interrupts current work, which can leave a change unfinished. Only the selected message goes early. Choose **Cancel** to keep waiting.
- A message saved offline waits until the destination chat is ready. Slash commands also have their own behavior. Use a normal sentence to steer an active reply.

For a separate temporary question, try [`/btw`](/docs/using-the-app/revisit-a-chat/#ask-a-side-question) in a supported chat.

## Save a message while disconnected

1. Turn on both **Enable message queue** and **Keep queued messages after restart**. Open an editable agent chat. Wait for any attachment preparation or dictation to finish.
2. Type an ordinary message. Messages beginning with `/` need a connection. Tap the queue button to open **Queue on this device?**
3. Choose **Notify when ready** to get a reminder for review, **Manual** for no reminder, or **Send automatically** to allow delivery when the chat is ready. The first option is selected initially.
4. Tap **Save to queue**. Open **+ → Offline messages** to check the destination, agent, model, saved time and attachment count.
5. Reconnect to the original host. Keep AntiGem running with the original chat selected for a reminder or automatic delivery. The first waiting item must be able to go out. When reviewing manually, use **Open chat** and tap **↑**.

> [!WARNING]
> Automatic delivery can spend credits and let the agent use tools. Choose **Manual** for work you need to check again. An offline queue is tied to its chat, project, model, permission mode and host.

### Recover a new chat that disappeared before its first send

If you are sure the message never went out and the draft chat is gone, move it to another conversation.

1. Return to the original host and project. Open a different, editable chat with the **same agent**. It must be idle with an empty queue.
2. Open **+ → Offline messages**, find the saved item, then choose **Recover here**. Swipe the action row sideways if necessary.
3. Check the destination in the confirmation and choose **Move to queue**. This chat's history, current model and permissions now apply.
4. Review the message and its files, then send it manually. A recovered item cannot send itself.

If delivery is unconfirmed, resolve that first in the original chat. Moving a possibly delivered task can repeat it.

![Offline messages lists saved items. This is what the empty list looks like.](/screens/b11-offline-menu.webp "phone")

:::gallery
![Choose the delivery behavior before tapping Save to queue.](/screens/b11-offline-choice.webp "frame")

![Open the original conversation or remove a message that is no longer needed.](/screens/b11-offline-list.webp "frame")
:::

## Find out why a message is waiting

Tap **↑** on a blocked item to see the reason. A ready item can send immediately.

| What you see | What to do |
| --- | --- |
| **Review request** | Answer the [approval or question](/docs/using-the-app/chat-controls/) above the message box. |
| **Show agent queue** | Check the messages the agent already has and let that queue finish first. |
| **Show progress** or **Compacting** | Let context preparation, memory work or summarization finish. |
| **Agent status** | Check the agent's connection and sign-in. [Reconnect the chat](/docs/using-the-app/chat-troubleshooting/) if it stays offline. |
| **Check again** or **Retry** | Refresh the active reply or try loading history again. These actions do not resend the queued item. |
| **Restored · Review before resuming** | Read each item. Send one manually or resume automatic delivery if intended. |
| **Delivery unconfirmed** | Read recent messages and inspect any affected files or external service. If the request arrived, remove the waiting copy. Only send again when you have established that it never arrived. |
| **Restore the original model and permissions before sending** | Check the model name and sliders. Match the original settings and project before trying again. |
| **The queued voice note is missing** | Check **+ → Voice notes**. Recreate the message with an available recording or text. |

## Queue limit reached

Keep the draft while you reduce its size. AntiGem allows up to 50 queued messages in one chat and 200 across chats, with up to 32 attachments and 100,000 text characters per item. An item can have up to 8 MiB of encoded media. Encoding takes extra space, so a file smaller than 8 MiB on disk can still be too large. Other queues share storage and memory limits.

Remove unneeded queued copies or send them when ready. For a large file, reconnect and upload it online or [reference the original on the host](/docs/using-the-app/attachments/). Keep project files and voice notes available until delivery is confirmed. If AntiGem cannot save or load the queue, check free device storage before closing the app.
