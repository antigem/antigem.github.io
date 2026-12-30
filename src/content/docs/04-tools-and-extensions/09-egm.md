---
title: Review a design before changing code
sidebar: Design reviews (EGM)
description: Install EGM, choose reviewers, examine an existing plan or create a new one, and find the reports in your project.
updated: 3.0.0-beta.11
aliases: ["egm", "design reviews"]
---

**Design reviews (EGM)** uses Google's Elephant-Goldfish Model. The planner, called the Elephant, writes a proposal with you. Fresh reviewers, called Goldfish, read the document without the planning conversation. They can catch missing requirements or assumptions that were obvious only to the people in the chat.

Reviews use additional model requests. Each reviewer can read the document and relevant project files. For a small correction, ordinary chat can be enough.

![Open Setup first, then review the process and instructions.](/screens/b11-egm.webp "phone")

## Install and configure a first review

1. Open **Settings → Agents → Design reviews (EGM) → Setup**. Check the source and choose **Newest release** for the published package. **Development version (main)** tracks development changes and lacks a published release checksum.
2. Tap **Install EGM**. Wait for the download and installation messages. Check the resulting version and which commands it supports.
3. In **Review process**, turn on **Use the EGM commands**. Under **Goldfish reviewers**, choose **Quick · 2** to start. For a lower memory load set **Reviewers at the same time** to 1.
4. Turn on **Stop after each review stage** if you want to read each stage before continuing. Set **Re-reviews after fixes** to 0 to avoid automatic repeat rounds.
5. Open **Reports** and check **Folder for designs and reports**. Its default is `.egm` inside your project. To change it, enter a project-relative folder and tap **Save**.
6. In **Instructions**, try **Preview instructions**. Select **Normal chats** or **Jarvis chats** and an available command. This shows an example of the instructions without starting a run.

The setup installs files on this phone. For a first run, use a local coding agent that can read them and write reports into your chosen project. In an ordinary chat the agent also needs a way to start independent reviewers.

## Review an existing design

Start a new chat with the project containing the document. Supply the path to your own document after the command. For a design stored under `docs`, the message might look like this.

```text
/egm-review docs/sync-design.md
```

The reviewers inspect the supplied document and the planner collects their findings. Read the report before deciding whether the agent should revise the document, you will revise it yourself, or the review should end. If no agent can read the file, check the project and host before granting wider access.

## Plan a new feature

Start a new project chat and send a task with a goal and constraints.

> /egm Plan offline editing for my notes project. Preserve local edits after a restart, explain how conflicts will be handled and avoid adding a paid service. Wait for my approval before implementation.

1. Answer the planner's questions. Ask for assumptions to be written down so independent reviewers can see them.
2. Read each section of the design and request corrections. The planner can write design documents and review reports during this stage.
3. Read the findings and the planner's response. Ask for another review if an important issue remains unresolved.
4. Approve implementation explicitly only when you want code changes. If you wanted documentation only, tell the agent to stop with the design.
5. Inspect the project files and review future permission requests separately. The review instructions guide the agent. Your [permission mode](/docs/agents/permissions/) controls what it can actually change.

## Try a smaller review when available

If the installed package lists **/egm-lite**, use it for a focused bug fix or small change. For example, type `/egm-lite Plan a fix for the empty-state label in the task list`. The agent first identifies risks and waits.

| Reply in the conversation | Expected next step |
| --- | --- |
| `checklist` | Write a short plan in `egm_lite_checklist.md` |
| `goldfish` | Ask one fresh reviewer to check the plan |
| `exec` | Authorize the planned implementation. Skip this if you only want a review. |
| `review` | Ask a reviewer to inspect the changes |

The lite workflow uses one reviewer regardless of the larger review preset. If it is absent in **Review process**, use a supported command or check for a package update.

## Choose the review depth

**Quick · 2** checks comprehension and design problems. **Standard · 3** adds implementation readiness. **Full · 8** also includes alternative approaches, structure, writing and codebase details. You can pick individual reviewers. At least one remains selected.

A higher parallel count lets more reviewers work at once but uses more memory. A higher re-review limit can repeat work after fixes and spend more tokens. Use the progress and reports to check which reviews actually finished.

### Use Jarvis to coordinate the work

In a [Jarvis chat](/docs/power-features/jarvis/), the command starts a coordinated review. Under **Design reviews (EGM) → Instructions → Jarvis**, choose **A separate planner chat** or **Jarvis itself**. The first choice keeps the planning discussion in another conversation. Choosing Jarvis uses its own conversation for planning.

Jarvis starts separate reviewer chats and shows stages as mission steps. Open the chats to inspect their work. If you stop the main conversation, check delegated work separately. Each active chat consumes resources.

### Change the wording

Open **Instructions → Normal chats** or **Jarvis chats**. Review the template, make the desired change and tap **Save**. The shared wording applies across commands for that role. Check **Preview instructions** afterward. Use **Reset to default** in the editor to restore the original template and save it.

## Find reports and resolve failures

- **Where are the files?** Open **Files**, navigate to the project and open the chosen reports folder. If `.egm` is missing, enable hidden files in **Sort & view…**. Look inside the topic folder. Review these files before committing or sharing them.
- **The setup page reports a checksum mismatch.** Stop using that download. Confirm the source and retry the published release. If verification still fails, wait for a corrected release or report the error.
- **Commands missing.** Check the installed version, **Use the EGM commands** and whether the specific command is available. Open the slash menu in a new connected coding chat.
- **No independent reviewers.** If the agent has no subagent tool, try a configured Jarvis chat. If a reviewer cannot open the required files, treat its report as incomplete.
- **The phone slows down.** Lower parallel reviewers to 1 and use Quick for your next run.
- **Resume later.** Save the design path and stop work. Use `/egm-review` with that file when ready.

Turn off **Use the EGM commands** to hide the shortcuts while keeping the installation. **Setup → Remove EGM** removes the package and its rules after confirmation. The designs and reports in your projects remain.
