---
title: Run Antigravity in the cloud
sidebar: Antigravity cloud projects
description: Connect a GitHub repository, start a cloud chat, preview work and recover an expired connection or sleeping session.
updated: 3.0.0-beta.11
---

A cloud project gives Antigravity a separate computer in Google's cloud. It can work while your phone is off. It sees the repositories you grant it. A file path from your phone or an unsaved local change won't appear there automatically.

Beta.11 lists a personal Google account with Google AI Pro or Ultra and agy 1.5 or newer as prerequisites. Availability also depends on the account and service region. Start with [Antigravity sign-in](/docs/agents/antigravity/).

## Turn on cloud projects

1. Open **Settings → Agents → Antigravity → Cloud agents** and turn on **Cloud agents**.
2. Give the server about a minute after startup. **Cloud projects & repos** manages projects. **Connections (GitHub, Drive…)** manages the services available to this account.
3. Open **Connections (GitHub, Drive…)** and find GitHub. Tap **Connect**. In the browser, check that the Google account matches your Antigravity account and choose only the GitHub repositories you intend to share.
4. Return to the app and check for **Connected**. This grant is separate from signing in under **Settings → Connections → GitHub** for regular Git work.

![Check account eligibility before turning on Cloud agents.](/screens/b11-agy-cloud.webp "phone")

## Start with one repository

1. Open **Cloud projects & repos → Projects → New cloud project**. Enter a **Project name**.
2. Under **GitHub repos**, select a practice repository. If prompted, tap **Connect GitHub** to complete the browser grant first. Private repositories grouped in one project must share an owner.
3. Tap **Create**. A project with no selected repositories starts in an empty folder.
4. Start a new **Antigravity** chat. Open the project selector and choose the project in **Cloud**. If the project manager offers **New chat here**, you can use that shortcut.
5. Check the cloud project name in chat. Send **“List the repositories you can see. Read the README and summarize what this project does. Make no changes.”** The first request can take time while the machine starts and retrieves the repositories.
6. Verify the reported repository and branch before asking for edits. Ask for a summary and review the resulting changes before requesting a commit, push or pull request. A changed file in a cloud session does not mean your phone's copy is updated.

## Inspect the cloud workspace

Use **Run** in the cloud chat for a command such as `pwd`. The agent runs it on the cloud machine and returns the output in chat. Opening the ordinary Terminal page can reach a different machine.

To preview an existing development site, ask the agent which port it is serving on. Tap **Preview**, select the port or enter it, then choose **Open in app** or **Open in browser**. Dots indicate ports seen in the agent's commands. In the app preview, change **Path** to open a particular page.

If a port fails, ask whether the server is still running in this cloud workspace and listening on the expected interface. Check the port against the app's startup output. Avoid exposing private pages or credentials in a preview.

## Reopen and reconnect

| Issue | Recovery |
| --- | --- |
| The cloud section is missing | Use a new Antigravity draft. Check **Cloud agents**, the signed-in account, agy version and whether startup has finished. |
| Connections have not loaded | Tap **Retry** after the server is ready. If needed, use **Open web page** to check access for the same account. |
| GitHub is connected but the repository is missing | Check which repositories the Antigravity app can access in GitHub. Return to the project editor and tap reload. Verify the owner of each private repository. |
| Expired connection | In **Connections**, choose **Reconnect** beside the service and complete the browser steps again. |
| The saved chat appears but live history is missing | Allow the machine to wake. Tap **Retry** if shown. Check for a pending approval or a new reply before resending a follow-up. |
| Several cloud environments are busy | Let one task finish before starting another. Check whether the message names a daily time or chat limit and wait for its reset. |
| I can't find local permissions, the browser sign-in chip or `/btw` | Those controls belong to regular hub chats. Choose a local project in a new chat for that workflow. |

## Change access or remove a project

- In **Projects**, tap **Repos**, change the repository selection and **Save**. Use the project's **⋮ → Rename** to change its name.
- In **Connections**, **Disconnect** removes the cloud agent's access to that service until you reconnect.
- Turning off **Cloud agents** stops AntiGem requesting cloud projects and conversations. To check work already in progress, reopen the cloud chat and inspect its status.
- **⋮ → Delete** removes that cloud project and its cloud chats. Preserve work and conversation details you need first. The GitHub repositories themselves remain.
