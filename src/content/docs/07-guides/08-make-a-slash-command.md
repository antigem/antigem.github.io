---
title: Make a custom slash command
sidebar: Make a slash command
description: Turn a repeated instruction into a short command, preview the expanded prompt and attach an optional plugin or skill.
updated: 3.0.0-beta.11
---

Create a shortcut called `/explain_one` to ask for a short explanation in everyday language. You can reuse it with a different subject each time.

![Add command creates the shortcut. Restore defaults changes built-in shortcuts.](/screens/b11-custom-commands.webp "frame")

## Create the command

1. Open **Settings → Extensions → Custom commands → Add command**.
2. In **Name**, enter `explain_one`. The app supplies the slash.
3. In **Description (shown in the / list)**, enter **Explain one topic with an example**.
4. In **Expands to**, paste this text.

```text
Explain $ARGUMENTS in two plain sentences.
Give one example a beginner could recognize.
Use only the text I supplied. Do not run tools.
```

5. Check **Preview**. AntiGem uses a sample argument such as `main.kt` so you can see where the replacement goes. This preview does not send a message.
6. Leave **Plugin** set to **None** and tap **Save**.

:::gallery
![The preview substitutes main.kt for the argument. Check the result before saving.](/screens/b11-command-ready.webp "frame")

![The saved shortcut appears in the list with a Custom label.](/screens/b11-command-saved.webp "phone")
:::

## Try it in a chat

Open a coding chat. Type `/explain` and select **/explain_one** from **Custom commands**. Add a topic so the message reads `/explain_one a Git branch`. Send it.

The model receives your instructions with **a Git branch** in place of `$ARGUMENTS`. The conversation shows the compact command. Tap the sent message and choose **View full prompt** where available to check the expansion. This can reveal other instructions and private project information, so keep it out of shared screenshots.

![Type part of the command name and check its description before selecting it.](/screens/b11-chat-slash.webp "phone")

## How the placeholder works

- Use uppercase `$ARGUMENTS` exactly where the rest of the message should appear. It takes all text after the command, including multiple words.
- If you omit the placeholder, any text you add after the command follows the expansion. This works well for a reusable instruction such as **“Rewrite the following paragraph in everyday language.”**
- If you send no additional text, `$ARGUMENTS` becomes empty. You can include an instruction asking the agent to request the missing input before proceeding.
- This shortcut provides instructions to a model. It cannot authorize a tool or enforce an access restriction. Choose the [permission mode](/docs/agents/permissions/) separately.

## Attach a plugin or skill

1. First install and enable the [app plugin](/docs/tools-and-extensions/custom-plugins/). Connect **Custom Plugin MCP** to the intended agent if the task needs the plugin's tools.
2. Open your custom command's **Edit** action. Select **Plugin** and choose the enabled entry.
3. If the plugin has guides, select **Skill** or leave **None (whole plugin)**. Check the preview, then **Save**.
4. Try a new chat. For a plugin that counts words, ask it to call the tool on a short phrase and inspect the tool result.

## Edit, delete and restore

In **Custom commands**, tap **Edit** beside a command to change its name or expansion. **Delete** removes the shortcut after confirmation. **Restore defaults** restores the included commands and replaces your edits to commands with those names. It keeps other custom commands.

If **Save** rejects a name, use 1–48 letters, digits, underscores or hyphens. Begin with a letter or digit. Names must be unique even when capitalization differs. `plu` and `antigem` are reserved. Use a distinct name from the active agent's own commands. You need some expansion text or a plugin selection.
