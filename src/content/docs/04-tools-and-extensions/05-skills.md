---
title: Add and use an agent skill
sidebar: Skills
description: Import a skill from GitHub, read its instructions, use it in a new chat and update or remove it without overwriting local work.
updated: 3.0.0-beta.11
aliases: ["skills", "add skill"]
---

A **skill** teaches a coding agent how to do a particular task. It can describe a review checklist, formatting conventions or the order in which to use tools. A skill can refer to additional files and scripts. Review what it asks the agent to do before trusting it with a project.

A skill supplies instructions. To give the agent an action it cannot already perform, connect an appropriate [MCP server](/docs/tools-and-extensions/mcp-explained/). For a short text expansion, try a [custom command](/docs/guides/make-a-slash-command/).

## Add skills from GitHub

1. Open **Settings → Agents → your coding agent → Skills**. Check that the intended agent and machine are selected. If the page is missing, [enable the agent](/docs/agents/overview/) and connect to its host.
2. Find **Add skills from GitHub**. In Antigravity, tap it to open the import panel.
3. Enter a trusted GitHub repository as `owner/repo` or paste a link to the specific folder. Tap **Find**. The app looks for folders containing `SKILL.md`.
4. Read the names, source paths and any replacement notices. Choose only the skills you want. **Select all** and **Select none** change the selection in bulk.
5. Tap **Add 1 skill** or the button with the selected count. If **Replace skills** appears, stop and check the conflicting folder. Replacement overwrites that folder and local edits. Make a copy first if needed.
6. Look under **Your skills**. Choose **Details** to inspect the instructions where offered. Verify that the skill is enabled.
7. Start a fresh chat with the same agent. Type `/` and search for the skill by name where supported. You can also ask the agent to use the named skill and explain its checklist before making any changes.

If the imported skill is for release notes, a useful first request is **“Use the release-notes skill to turn these three changes into a draft. Read only the text I paste here and don't publish anything.”** Compare the result with the documented format.

![Search a GitHub repository, then review which skills are on or off.](/screens/b11-codex-skills.webp "phone")

## Which skills are visible?

**Claude Code, OpenCode and Codex** have **Filter skills → All / On / Off**. A skill marked **Added by hand** has no saved GitHub source for automatic updates. A **Plugin** marker identifies instructions supplied with a plugin.

In **Antigravity → Skills**, use **Skill scope → Global (Default)**, **Project / Workspace** or **All**, then **Refresh**. A workspace skill appears only under its project. Check the active workspace and inspect the skill's Markdown. The **Add skills from GitHub** panel also manages imported skills.

An AntiGem **app plugin** can carry a different kind of guide under `skills/*.md`. Install and enable the [plugin](/docs/tools-and-extensions/custom-plugins/), connect **Custom Plugin MCP** for its tools and use `/plu:` in chat to pick the plugin and guide. An agent's GitHub importer expects `SKILL.md` folders.

## Turn off, update or remove

- **Keep but disable.** Clear the skill's checkbox or switch where available. Open a new chat. Turn it back on later under **Off** or **All**.
- **Update.** For a skill added from GitHub, use **Update from GitHub** or import the same source again. Review source changes and back up local edits first.
- **Remove.** Use the bin and read the path in the confirmation. The folder is deleted. A manually added skill may have no downloadable copy. For bundled or plugin-managed skills, manage the supplying plugin instead.
- **Check a change.** Start a new chat. An existing session can continue with instructions loaded earlier.

## What a skill contains

A simple repository might contain `skills/release-notes/SKILL.md`. Its short name and description help the agent decide when the instructions apply.

```markdown
---
name: release-notes
description: Draft release notes from a supplied list of changes.
---

Group changes under Added, Fixed and Changed.
Use one sentence per change.
Ask for missing version information. Leave publishing to the user.
```

Keep credentials and personal data out of shared skills. If a skill includes commands or links, inspect the destination and permissions before allowing them.

## Troubleshooting

- **No skills found.** Check the branch and folder and look for the exact filename `SKILL.md`. A repository may instead be a plugin marketplace. Claude Code and Codex accept those under **Plugins → Marketplaces**. Antigravity offers **Plugins → Install a plugin from GitHub**.
- **A different skill has this name.** Compare source folders. Cancel the replacement if you intended to keep both.
- **Set up with AI appears.** Review the suggested target under **Install it for** and **What to install**. **Copy prompt** prepares instructions to paste into an agent chat. Read them before sending. The button itself does not install anything.
- **The agent knows the steps but cannot act.** Check required tools, Android permissions, agent mode and project scope. The skill cannot grant them.
- **An old server cannot list skills.** Check the bridge version on the affected host. Restart after updating, reconnect and reopen the correct agent's **Skills** page.
