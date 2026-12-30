---
title: Give agents standing instructions
sidebar: Global context
description: Add instructions to regular chats, choose how often they are sent, preview variables and decide whether Jarvis should receive them.
updated: 3.0.0-beta.11
---

**Global context** adds instructions to the messages an agent receives. The normal chat bubble keeps your own message short. This is useful for preferences such as **“Explain new terms the first time you use them.”** Keep secrets, account details and rules meant for one private project out of shared instructions.

## See what the agent receives

Open **Settings → Agents → Global context**. **Built-in context** explains the app, how to display supported content and where the agent runs. Tap **Show exactly what is sent** to inspect its text. **Hide the text** folds it again.

The machine details follow **Settings → Connections → Where agents run**. A local phone environment, a rooted Ubuntu environment, a connected PC and a server can need different commands. Check the host before giving a persistent instruction about tools or paths.

Tap **Preview** for the enabled entries grouped by first message and every message. The overview can show placeholders. To inspect their current values, use **Preview draft** inside a particular entry.

![Review built-in instructions and variable replacements before adding your own.](/screens/b11-global-context.webp "frame")

## Add a preference

1. Under **Your context**, tap **Add**. Enter a **Title** such as **Short answers**.
2. In **What the agent should know or do**, enter **“For setup questions, list the first three steps and tell me what I should see afterward.”**
3. Under **When to send**, choose **First message of each chat**. The instruction goes with the first message and can be sent again when you change it. Choose **Every message** for a short reminder you want repeated, which adds input each time.
4. Leave **Also for Jarvis** off unless the instruction fits Jarvis conversations and tasks it starts. Jarvis has its own rules that take precedence if they conflict.
5. Check **Preview draft**, close the preview and tap **Save**. Verify the entry's switch is on.
6. Ask a setup question in a new coding chat. To inspect a sent message, tap your bubble and choose **View full prompt** if available. That view can include private details.

Use the entry's switch to pause it. Tap the entry to edit it or choose **Delete** and confirm. Earlier messages can retain old instructions. Start a new chat if you need a clean comparison.

## Use date, time or language automatically

Turn on **Fill context variables**. The switch affects **all** entries in regular agent chats. Place the cursor in an entry's title or instructions and tap **Insert variable**. You can also type two opening braces and start a name to see suggestions.

| Placeholder | Value when sent |
| --- | --- |
| `{{sent_date}}` | Current date, in year-month-day format |
| `{{sent_time}}` | Local time in hours, minutes and seconds |
| `{{timezone}}` | The device's time zone |
| `{{lang}}` | Device language tag |

For example, try **“When I say today, use {{sent_date}} in {{timezone}}.”** If the chat runs across several days, use **Every message** for a changing date. A first-message-only instruction keeps the earlier date until it is sent again.

## Add a reusable text variable

1. Open **Context variables → Add variable** or choose **Add variable** inside the insertion picker.
2. Enter a new **Name**, such as `answer_style`. Begin with a lowercase letter and use up to 32 lowercase letters, digits or underscores. Built-in names are reserved.
3. Under **Value source**, choose **Text** and enter a short value such as **a numbered checklist**.
4. Tap **Save**, or **Save and insert** inside the picker. In an entry, try **“Use {{answer_style}} for setup instructions.”**
5. Tap **Preview draft**, then **Close → Save**. Check the preview again after editing the variable.

A variable saved in the picker stays available even if you discard the context draft. Edit or remove it under **Context variables**. Unknown names, deleted variables and disabled substitution leave placeholders visible. Jarvis receives the original placeholders.

## Use a local script only if needed

A **Bash script** variable runs on this phone and sends its output to the agent. Review the script and its output first. Use a script that prints only the intended text and makes no changes.

1. Save a trusted script under AntiGem's terminal home. A harmless example is a script that prints the words `practice workspace`.
2. Choose **Add variable → Value source → Bash script**. Use a relative **Script path**, for example `scripts/workspace-label.sh`. The file must already exist inside that home folder.
3. With variable filling enabled, tap **Run script preview** only when you are ready to execute it. Check the output, save the variable and insert it into an entry.
4. Open **Preview draft**. Script output requires the explicit preview action. When the entry is sent with substitution enabled, the referenced script can run again.

Keep scripts quick and small. Beta.11 allows up to 32 custom variables and uses up to three distinct scripts across entries in one send. A failed script, missing local terminal or long output can leave a placeholder unchanged. Avoid scripts that print environment variables, credentials or private files.

## Pick the right place for a rule

- **Global context** is for instructions you want sent to ordinary coding chats. **On-device** uses its own **Chat defaults → System prompt**.
- [Agent memory](/docs/tools-and-extensions/agent-memory/) is for saved facts and history that agents can look up.
- [Custom commands](/docs/guides/make-a-slash-command/) are for prompts you choose to send on demand.
- [Environment variables](/docs/tools-and-extensions/environment-variables/) supply values to local programs.
- [Permission rules](/docs/agents/permissions/) control access. A written preference alone cannot prevent an operation.
