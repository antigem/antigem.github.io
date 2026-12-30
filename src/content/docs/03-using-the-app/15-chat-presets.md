---
title: "Save a chat setup and reuse it"
sidebar: "Chat presets"
description: "Start a new draft with a chosen agent, model, project and instructions. Use it from Android Share, a shortcut or a widget."
updated: 3.0.0-beta.11
aliases: ["preset", "presets", "chat preset"]
---

A **chat preset** remembers how you want a new chat set up. Use one for a task you repeat, such as reviewing screenshots. Each use opens a draft for you to read and send. To continue a previous conversation with its history, [pin that chat](/docs/using-the-app/main-screen/#pin-a-conversation-for-one-tap-access) instead.

## Create a screenshot review preset

1. Open a regular, non-cloud chat. Choose your agent, an image-capable model and the [permission mode](/docs/using-the-app/chat-controls/) you want. Pick a project in a fresh draft if this task always concerns the same folder.
2. Tap **+ → Chat presets → Create from current chat**.
3. Set **Name** to *Explain this screen*. In **Instructions**, enter “Explain what this screen is asking for. Name the button I should tap next and mention any effect on my files. Ask if a label is hard to read.”
4. Optionally add **Preferred tools**, such as “Use only the attached image.” These words appear in the draft. They do not grant or withdraw tool access. Use the actual agent controls for restrictions.
5. Review the selections below the instructions. Tap **×** on **Model**, **Use saved project** or **Require matching permissions** to drop that requirement. Without a saved model or project, check the current choice before sending.
6. Tap **Save preset**. Look for *Explain this screen* in the list.

A preset belongs to the original host and agent on this device. It can check for matching permissions when available. It won't silently grant those permissions. Keep passwords, sign-in codes and keys out of the instructions.

:::gallery
![A second example, Review notes, uses a text-only sample model. Choose an image-capable model for the screenshot preset.](/screens/b11-preset-filled.webp "frame")

![Use a saved preset, edit it or pin a shortcut.](/screens/b11-preset-save.webp "phone")
:::

## Open a draft from chat

1. Tap **+ → Chat presets → Use** beside the preset.
2. Check the displayed agent, model, host, project, permission requirement and instructions.
3. Tap **Open draft**, attach the screenshot using **+ → Photos**, then add any details about your problem.
4. Read the message and tap **Send**. Check that the response addresses the image you chose.

## Start from Android Share

In Gallery, select a screenshot and tap **Share → AntiGem → Add to chat**. Review it and uncheck extra items. Type your question, choose **Use a chat preset** and select the preset. Check the host before tapping **Open draft**. The selected files will be copied there. Your shared text follows the preset instructions in the new draft.

For a general reusable slash phrase inside an existing chat, see [Custom commands](/docs/tools-and-extensions/slash-commands/). For a task starting in another app, see [Android sharing](/docs/using-the-app/attachments/).

## Pin, edit or remove a preset

Open **+ → Chat presets**. Swipe the row of actions sideways if you can't see them all.

- **Pin** asks your launcher to create a shortcut. A shortcut still leads to a reviewable draft.
- **Edit** changes the name, instructions and tool preferences or lets you clear saved requirements. Use **Save preset** when finished. To capture a different host, agent or replacement model, set it up in chat and create a new preset.
- **Delete** asks for confirmation. Deleting a preset leaves the conversations you already started with it. Remove any obsolete launcher shortcuts separately.

You can also long-press an empty area of the Android home screen, choose **Widgets → AntiGem → Quick actions** and select the preset during setup. Reconfigure a widget after renaming or removing a preset. See [Home screen](/docs/power-features/home-screen/) for more shortcuts.

## When a preset will not open

- **Create from current chat** is unavailable in a cloud chat. Wait for startup or a pending share to finish. The device can hold 64 presets. A nonblank name is required. Names allow 48 characters, instructions 12,000 and tool preferences 1,000.
- **Reconnect** means you need the saved host. Check **Settings → Connections**. If the project is unavailable, reopen that folder there before trying again.
- **Enable this agent first** means you need it under **Settings → Agents → Manage agents**. If a model is missing, check that agent's model list and provider.
- **Permission mode changed** or **New chat uses different permissions** means the saved requirement and the current controls differ. Review the intended access first. Make a new preset with safer settings if needed.
- **Shared files changed** means the original selection changed. Return to the source app and share the files again.
- **Preset no longer available** can mean an old shortcut points to a deleted preset. Choose the current preset in AntiGem and pin it again.
