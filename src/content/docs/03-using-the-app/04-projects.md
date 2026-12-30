---
title: Choose a project or start a new one
sidebar: Projects
description: Give a coding agent a working folder, find an existing project, or start from a template or Git repository.
updated: 3.0.0-beta.11
aliases: ["projects", "workspace", "select project", "open folder", "create project"]
---

A **project** is a folder on the machine where your coding agent works. It might contain a single page called `index.html` or thousands of files. Choose a specific project folder so your agent starts in the right place. Its permission settings determine what else it can access.

For a question like “What is a loop?” choose **No workspace**. For “Change the headline on my site,” pick the folder with the site's files. An [on-device model](/docs/power-features/on-device-models/) can discuss text you provide, but it has no file tools.

## Open an existing project in chat

1. Check **Settings → Connections** to see where agents run. If you use a PC or server, connect to it first.
2. Open a **new chat**. Choose a coding agent, then tap **Select Project** in the header. On a compact layout, look under **⋯ → Choose project**.
3. In **Choose project**, look at the path under each name. Two folders called `website` can contain different versions. Choose the right one.
4. If the folder is missing, tap **Refresh**. For a project elsewhere, tap **Open folder**, use **Places** to reach its parent and open the folder itself. Tap **Use this folder**.
5. Check the project name in the chat header. Opening a local or server folder here also selects it in the [IDE](/docs/using-the-app/editor-and-git/).
6. Send a small first request to confirm the location.

```text
Tell me the working folder and list its top-level files.
Read only. Leave the files unchanged.
```

Compare the response with **IDE → ☰ → Explorer**. If you recognize the names, you're ready to work. If the location is wrong, stop any ongoing operations and open a fresh chat with the correct project.

![Choose a recent project, Clone repo or Open folder. No workspace clears the folder selection.](/screens/b11-project-picker.webp "phone")

![Use the breadcrumb to check the folder and confirm with Use this folder.](/screens/b11-clone-location.webp "frame")

## Make a new project

1. From the new chat, open **Select Project → Open folder**. Open the **parent** folder where you want to keep the project. **Places → Projects** is a good starting point when available.
2. Tap **+ → Project from template**. Enter a new **Project name**, such as `pocket-list`. Leave slashes out of the name.
3. Pick **Web** for an HTML, CSS and JavaScript site, **Blank** to create your own files, or **Python**, **Node.js**, **Kotlin** or **C++** for a program.
4. Tap **Create & open**. The new folder becomes your project. Open **IDE → ☰ → Explorer** to see the starter files.

A template supplies files. You may still need a language runtime or compiler on that machine to run the program. Try the [first web app walkthrough](/docs/guides/build-a-web-app/) for a small example.

You can also create a project from the **+** button in **Files** on the agent's machine. If you only want an empty directory for photos or documents, choose **Folder** instead.

:::gallery
![The floating plus can create a file, folder or project.](/screens/b11-file-plus.webp "phone")

![Select Web for a small HTML project. Name it before using Create & open.](/screens/b11-project-template.webp "phone")
:::

## Clone a project from Git

Cloning downloads a working copy and its Git history. You can edit that copy without publishing anything.

1. In **Choose project**, tap **Clone repo**.
2. Paste the repository's HTTPS address into **Repository URL**. Use the repository's main URL, without a file path, branch page or access token. If you're signed in, you can also search your repositories.
3. Leave **Project name (optional)** blank to use the repository name. For a second copy, enter a new name using letters, digits, underscores, hyphens or periods.
4. Tap **Clone**. Check the target directory in the progress log. When cloning finishes, the chat uses the new project.

A local Termux clone can appear directly under your home folder, such as `~/pocket-list`. A server or Ubuntu environment can use a configured projects folder such as `~/projects/pocket-list`. Use the actual path displayed.

If you stop a long download, check the destination in Files before retrying. A partially filled directory can prevent the next clone. Choose a different name if you need to preserve it.

For private repositories, connect [GitHub](/docs/power-features/github/) or [GitLab](/docs/using-the-app/gitlab/) on the same machine first. For a complete example, follow [Start from GitHub](/docs/guides/start-from-github/).

## Where to keep files

| Location | When to use it |
| --- | --- |
| Home (`~`) or `~/projects` | Code, command-line tools, Git and installed dependencies. Each environment has its own home. |
| Phone's shared storage | Documents, pictures and exports. Android can limit direct execution and symbolic links here. |
| A PC, server or Ubuntu folder | Projects whose tools and dependencies live there. Connect to that environment before opening the folder. |
| Antigravity cloud project | A cloud session with repositories available to that project. Pick **New cloud project** in the cloud section when enabled. See [Antigravity](/docs/agents/antigravity/). |

If Android asks for **All files access**, allow it only if you want to work with shared storage. For a file from another app, you can also [share a copy](/docs/using-the-app/moving-files/) to your project. If package installation fails in Downloads, copy the project to your Linux home and reopen it there.

## Change projects without losing your place

- **Chat** keeps the project chosen for its first message. Start a new chat to work somewhere else.
- **History** can filter chats by project. A sidebar folder such as “Work” groups conversations and leaves files in their original locations.
- **IDE** can open another folder independently. Check open tabs because files from the previous project can stay open.
- **Run** has a folder selector. Check it before starting a command.
- **Terminal** sessions keep their own current directories. Run `pwd` to see yours. A terminal-only SSH connection may lead to a different machine.

To remove a manually added shortcut, open **IDE → ☰ → Select Project** or tap the current project name, then choose **Remove project** beside that entry. Files stay on disk. Folders under the configured projects directory can appear again when AntiGem rescans it.

## Fix a missing project or disabled picker

**There's no Select Project button.** Finish or stop any active turn, leave read-only history or a voice call, and open a new empty chat. In an existing chat the header can show its current project without opening a picker.

**The folder list is blank.** Open Files on the same machine and check its home. If Files is offline too, open **Settings → About & help → Troubleshoot**. Restore the connection, then return to **Choose project → Refresh**. A project on your phone will not automatically appear on a PC. [Copy files between machines](/docs/using-the-app/moving-files/) if you need them there.

**Create & open fails.** Check the parent folder, available space and write access. If the project already exists, open the folder and tap **Use this folder**. Choose a new name for a separate copy.

**The project is right but a file is missing.** Compare paths in the editor and Files. Save unsaved edits, refresh the file list, check hidden files and verify the current [Git branch](/docs/using-the-app/git/).
