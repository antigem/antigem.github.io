---
title: Include skills in a plugin
sidebar: Skill files
description: Package Markdown instructions that an agent can discover in chat, retrieve by name and use with a plugin’s tools.
updated: 3.0.0-beta.11
---

A plugin skill explains when to call a tool, which arguments to supply and how to recognize success. A package that only teaches a workflow can contain just a manifest and a skill. Connect the [finished plugin](/docs/tools-and-extensions/custom-plugins/) to the agent that will use it.

## Layout

Add a **skills** folder beside the plugin manifest. For the [Hello MCP example](./01-overview.md), use the following layout.

```text
hello-mcp/
  manifest.json
  worker.js
  skills/
    greeting.md
    greeting/
      examples.md
```

Only Markdown files directly inside `skills/` are independent skills. The filename without `.md` is the skill ID. Use letters, digits, dots, hyphens or underscores. An optional folder with that ID holds the skill's detail files. Nested files belong to the parent skill.

In **skills/greeting.md**, give the agent a concise procedure.

```markdown
---
name: Greet one person
description: Use the hello tool to greet a name and report the saved count.
---

Ask for a name if it is missing.
Call hello exactly once with a single name.
Return the greeting and count from the actual tool result.
If the input fails, explain the error before retrying.
For example inputs, read examples.md.
```

For **skills/greeting/examples.md**, include a sample like `{"name":"Ada"}` and the expected greeting. Keep large references in these optional files. If front matter is missing, the title and description can come from the first heading and paragraph.

## What the model gets

A plugin with skills can offer the following additional tools through its own MCP connection.

| Tool | Result |
| --- | --- |
| `get_skills` | Names, titles, descriptions, paths and detail-file counts |
| `get_skill` with `{"name":"greeting"}` | The main file's content, path and detail-file list |
| `get_skill_file` with `{"name":"greeting","file":"examples.md"}` | One supporting file relative to the skill's detail folder |

The server can also include skill instructions in its MCP initialization reply. A declared plugin tool with the same name replaces the corresponding built-in skill helper. Avoid those names for unrelated tools.

Files are read when requested. Content over 512 KiB is truncated. An edit to a separate development draft still needs an update to reach the installed package.

## Install

1. Include `manifest.json` with `manifest_version`, a name, stable ID and version. Include a background worker when declaring custom `mcp_tools`. A skills-only package can omit both worker and `mcp_tools`.
2. For the existing Hello MCP example, increase the version and use **Settings → Extensions → App plugins → Update ZIP** on that installation. For a new plugin, use **Add ZIP**.
3. Check the installed skill count and connect the plugin under the intended agent's **MCP servers → Custom Plugin MCP**.
4. Open a new coding chat and type `/plu:`. Choose the plugin and then **greeting**. Enter a name and inspect whether the agent called the expected tool.

If the guide appears but the action fails, check the agent's server connection. If the guide itself is missing, check that the plugin is enabled, the file is directly under `skills/` and you updated the correct copy. An agent's separate GitHub skill importer expects folders containing `SKILL.md`. See [agent skills](/docs/tools-and-extensions/skills/).
