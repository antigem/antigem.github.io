---
title: Save commands, run them and inspect output
sidebar: Run
description: Set a working folder, create a repeatable command, switch between runs and send a failure to chat for help.
updated: 3.0.0-beta.11
aliases: ["run", "run command", "stop server command"]
---

Use **Run** for a command you expect to repeat, such as starting a project or checking a script. **Commands** lists what you can launch. **Runs** shows the output of each launch in its own tab. For a sequence of commands you type yourself, open [Terminal](/docs/using-the-app/terminal/).

> [!IMPORTANT]
> Tapping a command or suggested row starts it immediately. If you want to read or edit a saved command, tap **⋮** or long-press the row. Treat commands in a downloaded project like any other code you might run.

## Save your first command

Try a harmless command that reports the folder and lists its files.

1. Open **Run → Commands** from the page switcher. If Run is missing, open **IDE** and tap the arrow beside the green play button, then **Open Run screen**. To keep it in the switcher, use **Settings → Chat & navigation → Navigation pills → Pages & order**.
2. Tap **Choose a folder** or the folder name at the top. Choose the **IDE project**, a **Recent** folder or **Browse…**. Check the path.
3. Tap **New command**. Under **Name**, enter `Show project files`.
4. Under **Command**, enter `pwd && ls -la`. The first part prints the current directory. The second lists files, including hidden ones.
5. Leave **Folder (optional)** empty. Under **Save to**, choose **This project**, then tap **Save**.
6. Open **Project** and tap **Show project files**. You should see the expected path and filenames, followed by **Done** and **exit 0**.

If the path is wrong, open **Commands** and choose the intended folder before starting another run. The Run page remembers its own folder, so changing the chat project alone may leave Run pointing elsewhere.

:::gallery
![The folder above the command tabs is where this project command will start.](/screens/b11-run-page.webp "frame")

![Name the command, enter the command itself and choose its scope.](/screens/b11-run-create.webp "phone")
:::

## Choose where a command belongs

| Choice | What it does |
| --- | --- |
| **This project** | Saves the command in `.antigem/run.json` inside the project. Project commands can travel with the project in Git. |
| **Global (any folder)** | Saves the command under `~/.antigem/global-run.json` in AntiGem's local home. The command runs in the folder selected in Run. |
| **Folder (optional)** | Changes the working directory. For example, use `frontend` to run in the project's `frontend` subfolder. |

The working directory is where the program looks for relative paths such as `package.json`. An explicit absolute path must exist on the machine where the command runs. In a remote session, check that the folder belongs to that host. A separate Terminal SSH login does not move your project there.

To edit a saved command, tap **⋮ → Edit** or long-press it. Use **Duplicate** to experiment under a new name. Saving with a matching name can replace the original. Changing **Save to** moves the entry between scopes. **Delete** removes the saved command. Stop any active run separately.

Keep passwords, tokens and private URLs out of command names, command text and saved configuration. Commands can appear in the project, the run output and a chat draft.

## Suggested

Choose **Commands → Suggested** to see commands inferred from the selected folder. With no saved project commands, Run may open this section automatically.

- A `package.json` can supply scripts under names like `npm run dev`. Check which package manager the project actually uses before installing dependencies.
- Python markers such as `main.py`, `app.py`, `manage.py` or `requirements.txt` can produce script, server and package suggestions.
- Folders with `go.mod`, `Cargo.toml`, a Gradle configuration or a `Makefile` can offer build and test actions.

Tap the bookmark beside a suggestion (**Save to this project**) if you want to review or adapt it before starting it. Read both the command and any script it calls. Detecting a project type does not guarantee its tools are installed.

If **Nothing recognised** appears, select the exact folder containing the project files, or add the command yourself. A simple folder of HTML and CSS can use [a small local web server](/docs/guides/build-a-web-app/).

## While runs keep going

Switch to another AntiGem page and leave a program running. The floating Run bubble shows activity, a count for multiple running commands and a result after completion. Drag it out of the way or tap it to return. Android can still interrupt work under memory or background restrictions.

In **Runs**, swipe the row of tabs sideways to see every run. Tap a tab to inspect the command, folder, elapsed time and output. Tap the terminal area to type if the program is waiting for input.

- **Stop** interrupts this run and keeps the tab so you can read the output. If the process doesn't exit promptly, AntiGem tries to terminate it.
- **Run again** replaces the session in the same tab. If it is still running, the previous command is stopped first. Save any output you need before restarting.
- **×** means **Stop and close** on a running tab or **Close** on a finished one. This removes the tab and its displayed output. Pressing Enter after a run ends can also close it.

A server can stay **Running** for as long as it is listening for requests. **Done · exit 0** indicates the program reported success. **Failed** can include a nonzero exit code. **Stopped** means the run was interrupted. Read the surrounding output to see what actually happened.

## Send a failure to chat

1. Open the failed run. Find the **first** useful error and note the folder and command.
2. Tap the failure banner or **Send output to chat** on a finished run.
3. Review the draft. It can contain the command, path, exit status and up to the last 80 lines. Add an earlier error manually if the important line scrolled out of that excerpt.
4. Remove tokens, environment values, private addresses, paths and unrelated output. Check the target conversation and project.
5. Add a question such as “Explain the first error and suggest the smallest fix. Wait before editing or running anything.” Send the draft when ready.

If the command lost its connection midway, check whether the operation already completed on that machine before running it again. This matters for commands that upload, publish or delete data.

## Run the current file from the IDE

Open and save the file, then tap **Run Active File**. The open file's extension selects a runner. You need the corresponding program installed on the execution host.

| File extension | Default program |
| --- | --- |
| `.py`, `.pyw` | `python3` |
| `.js`, `.mjs`, `.cjs` | `node` |
| `.ts`, `.mts`, `.cts` | `npx tsx`, which may request a download |
| `.sh`, `.bash`, `.zsh` | `bash`, including for a `.zsh` file |
| `.c`, `.cpp`, `.cc`, `.cxx`, `.c++` | `gcc` or `g++`, then the compiled program |
| `.rs`, `.go` | `rustc` then the program, or `go run` |
| `.java`, `.kts` | `javac` then `java`, or `kotlinc -script` |
| `.php`, `.rb`, `.lua`, `.r` | `php`, `ruby`, `lua`, `Rscript` |

For a script that relies on a particular shell or a file with **No default runner**, create a profile. For plain HTML, use **Preview HTML** in the editor.

![The arrow beside the IDE play button lists project profiles and Open Run screen.](/screens/b11-ide-run.webp "phone")

### Add a run configuration

1. Open a project in **IDE**. Tap the arrow beside ▶, then **Add Run Configuration…**.
2. Pick a **Quick Preset** or fill in **Profile Name**, **Command to Execute** and **Working Directory (CWD)**. For a Python file, enter `python3 "${file}"` and use `${fileDirname}` for the working directory.
3. Choose **Set as default run profile** if appropriate. Tap **Save Profile**. Check the selected profile before pressing ▶.
4. Use **Run Configurations → Edit run.json in Editor** to inspect the project's saved commands. **Open Run screen** opens the folder in Run. Selecting **Auto: Run Active File** can immediately run the active file.

AntiGem fills in `${workspaceFolder}` with the project directory. For the editor's active file, `${file}` is the full path, `${fileDirname}` its parent folder, `${fileBasename}` its name with extension and `${fileBasenameNoExtension}` its name without the extension. Project profiles that require a current file are available through the IDE because Run has no active editor tab.

## Troubleshoot a command

**The wrong program starts.** Look for a named IDE profile beside ▶. A saved profile can remain selected when you change files. Review it before switching to automatic mode.

**Command not found.** Open a terminal on the same machine and check that the executable is installed there. Local Run uses Bash. Shell aliases or environment changes made in another interactive tab may be absent. Use the actual executable and verify the working folder.

**The PC won't let the phone run commands.** Open the PC connection's permission controls on the computer. Enable shell access only if intended, then reconnect. Otherwise use a project copied to the phone.

**Project commands disappeared.** Verify the folder, then look for `.antigem/run.json` using **Files → ⋮ → Show hidden files**. If Run reports invalid JSON, duplicate the file before repairing it. Check commas, quotes and brackets. Check IDE-only profiles in the IDE's run menu.

**It stops when I close the IDE panel.** The IDE closes its own runner when you dismiss it. Start a longer-lived command from **Run → Commands** and switch pages instead. See [background and notifications](/docs/using-the-app/background-and-notifications/) if Android pauses work.
