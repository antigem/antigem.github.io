---
title: Start from a GitHub repository
sidebar: Start from GitHub
description: Clone a repository, confirm the agent has the right folder and ask for a read-only project tour before changing code.
updated: 3.0.0-beta.11
aliases: ["clone", "clone repo", "clone github"]
---

Cloning creates a working copy of a repository on the machine where your agent runs. You can inspect the files and make local edits without sending changes back to GitHub.

You'll need Git available on that machine. For a private repository, first [connect GitHub](/docs/power-features/github/) with an account allowed to read it. If the project contains private code, confirm that you're allowed to share it with the model provider before asking an agent to inspect it.

## 1. Choose how to clone

### From an HTTPS address

1. On GitHub, open the repository's main page and copy its HTTPS clone URL. For a public example, you can use this documentation site's source.

```text
https://github.com/antigem/antigem.github.io.git
```

2. In AntiGem, choose a new chat and a coding agent. Confirm the intended host under **Settings → Connections**.
3. Tap **Select Project → Clone repo**. Paste the URL into **Repository URL**.
4. Leave **Project name (optional)** blank to use the repository's name, or enter `website` for a separate copy.
5. Tap **Clone**. Read the progress log and note the destination folder. After a successful clone, check the new chat's project name.

:::gallery
![Paste the HTTPS address and choose a local folder name.](/screens/b11-clone-dialog.webp "phone")

![The log shows the source and destination while Git works.](/screens/b11-clone-working.webp "frame")

![The checkmark shows the selected folder after cloning this website.](/screens/b11-clone-projects.webp "phone")
:::

### From your GitHub account

Open **Settings → Connections → GitHub → Repositories**. Search for the repository, tap its name, confirm the owner and choose **Clone and open**. Review the URL and project name, then tap **Clone**. Open a new chat and select the resulting folder.

### If you already have a copy

Skip cloning. In a new chat, tap **Select Project → Open folder**, navigate to the folder containing the repository and tap **Use this folder**. Check the full path when two copies have the same name.

## 2. Confirm the project

1. Open **IDE → ☰ → Explorer**. Check the top-level files. In this website example you should find `README.md`, `package.json` and `src`.
2. Open `README.md` and tap **Preview Markdown**. Read the setup instructions.
3. Open **Git** and check the branch. A fresh clone normally starts without your own local edits. If there are changes already, inspect them before working.
4. For a second check, open **Terminal** from the project sidebar. Run the following in a Git project.

```bash
pwd
git status --short --branch
```

The first line of the Git output should identify the branch. Any additional paths may represent local changes. If `pwd` reports a different machine or directory than expected, return to **Settings → Terminal → Terminal connection** and check where that session opened.

## 3. Ask for a read-only tour

Return to your chat and send a small request.

```text
Read the README and list the top-level files. Explain what this project does,
where the main code lives and which files control dependencies.
Identify the documented steps for running it and any prerequisites.
Please leave the files unchanged and do not install or run the project.
```

Review any tool requests. For the documentation repository, try asking “Which Markdown file would I edit to improve the installation guide?” Compare the path with what you see under `src/content/docs`.

## 4. Make one reversible change

1. If you want to edit, switch to **IDE → Git**, tap the branch name, then **+ Create New Branch**. Enter `docs/practice` and tap **Create**.
2. Consider turning on [project checkpoints](/docs/power-features/project-checkpoints/) before the next agent request.
3. Ask for a specific change to one file, such as a clearer first sentence in the README. Tell the agent to leave committing and pushing to you.
4. Review the change in **IDE → Git → CHANGES**. Tap the filename to read the diff.
5. If you're happy with it, [stage that file and commit](/docs/using-the-app/git/#commit-one-file-without-the-others). To publish, use a repository and branch where you have write permission. A public clone alone doesn't grant that permission.

If you decide to run the project, review the code, package scripts and instructions first. A project can run scripts during dependency installation. Use the package manager and environment the project expects. Check [Run → Suggested](/docs/using-the-app/run/#suggested) for available commands.

## If the clone fails

- **Clone stays disabled** — Use an HTTPS repository URL and a valid optional name. Avoid spaces, slashes and names that consist only of `.` or `..`.
- **Folder already exists** — Open the existing copy or pick a new project name. Check the previous download before removing anything.
- **Repository not found** — Check the organization and project spelling, access permissions and which account is connected on that machine. An inaccessible private repository can produce the same message.
- **Authentication failed** — In **GitHub → Git identity**, check **Git uses your GitHub login**. Choose **Set up git** if offered, then retry only after verifying the sign-in.
- **Connection dropped** — Check the target in Files before retrying. Reconnect under **Settings → Connections**. Verify free space in [Storage Analyzer](/docs/using-the-app/storage-analyzer/).
- **Agent can't find files that are visible in the IDE** — Check the chat's host and project. A running chat keeps its original working folder. Start another chat with the cloned directory selected.
