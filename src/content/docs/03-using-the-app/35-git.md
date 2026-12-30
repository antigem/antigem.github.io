---
title: Review and commit changes with Git
sidebar: Git and branches
description: Read a diff, stage exactly the files you want, make a branch, save work in a stash and sync with a remote repository.
updated: 3.0.0-beta.11
aliases: ["git", "commit", "push", "pull", "branches", "git changes"]
---

Open **IDE → ☰ → Git**. Git records snapshots called **commits** in a project folder called a **repository**. You can make commits entirely on the current machine. **Push** publishes commits to a server such as [GitHub](/docs/power-features/github/) or [GitLab](/docs/using-the-app/gitlab/).

## Set up a new repository

If you already cloned the project, go straight to [Review the changes](#review-the-changes).

1. Open the specific [project folder](/docs/using-the-app/projects/) you want to track. Check its path at the top of the sidebar. Avoid using your whole home or Downloads folder.
2. In **Git**, if you see **Not a Git Repository**, tap **Initialize Git Repository**. This adds local Git history to the current folder.
3. Tap **Git Config**. Enter **Author Name** and **Author Email**. People with access to your commits can see these values. Use a private commit email if your provider offers one.
4. Leave **Save as Global Config** off for project-specific settings. Enabling it sets author and pull preferences for other repositories used by that account on this machine.
5. Leave **Remote Origin URL** blank for local work. To publish later, enter the HTTPS clone URL of an existing remote repository you control. This field changes the current project's destination. Keep credentials out of the URL.
6. Tap **Save**.

Before committing a new project, exclude secrets and build outputs you don't want in Git. For example, a web project may need a `.gitignore` file containing `.env` and `node_modules/` on separate lines. An ignore rule doesn't erase a file that Git already tracks.

:::gallery
![Choose Initialize Git Repository only when you intend to start a new repository here.](/screens/b11-ide-git.webp "frame")

![An initialized repository shows untracked files. The plus signs stage individual changes.](/screens/b11-git-project.webp "frame")
:::

## Review the changes

Save open tabs first and pause any agent still editing. In the **Git** panel, tap **Refresh**. Expand a section by tapping its title.

| Section | Meaning |
| --- | --- |
| **CHANGES** | Saved modifications to tracked files that haven't been staged. |
| **UNTRACKED** | New files Git has not added to history yet. |
| **STAGED CHANGES** | The versions selected for the upcoming commit. |
| **COMMIT HISTORY** | Recent commits on this branch. |

Tap a filename to open its **diff**, the lines that changed between versions. A plus marks an addition and a minus marks a removal. Look for accidental deletions, unrelated changes and private information. Use **Open Current File (Editable)** to make corrections, **Open Revision File (Read-Only)** to inspect the earlier version, or **Close Diff** to return.

An empty diff can mean the file is binary or there is no comparison available. Inspect any new file directly in **Explorer** before including it.

:::gallery
![One file is staged. The other four are still untracked.](/screens/b11-git-staged.webp "frame")

![Tap the staged file to review the additions before committing.](/screens/b11-git-diff.webp "frame")
:::

## Commit one file without the others

Suppose you changed `index.html`, but `draft.md` is still unfinished.

1. Tap **+** (**Stage**) beside `index.html`. Wait for it to appear in **STAGED CHANGES**.
2. Check **STAGED CHANGES** again. Tap **−** (**Unstage**) beside anything you want to leave out. This keeps its edits on disk.
3. If you edited `index.html` again after staging, review both sections. Stage the latest changes too if you want them included.
4. Enter a specific **Commit message**, such as “Make the home page title easier to read.”
5. Tap **Commit**. If **Git Author Setup** opens, review the name and email and tap **Save & Continue**. Read **Confirm Commit**, then confirm.
6. Open **COMMIT HISTORY** to see your commit. The unfinished `draft.md` should still be listed outside the commit.

> [!WARNING]
> In beta.11, confirming **Commit** with an empty staging area can automatically stage **all** changes, including untracked files. **Stage All** under **CHANGES** can include untracked files too. For a selective commit, stage each intended file and verify that **STAGED CHANGES** contains exactly those files before confirming.

**Working tree is clean** means Git sees no pending changes. It says nothing about whether you have pushed the commits.

![The Git Configuration dialog separates commit identity, pull strategy and origin. Leave global scope off for project-only changes.](/screens/b11-git-identity.webp "frame")

## Create or switch branches

A branch lets you work on a separate line of changes before merging it with the main project. Begin with at least one commit and save or set aside unfinished changes.

1. Tap the current branch name at the top of **Git**.
2. Choose **+ Create New Branch**. Enter a name like `feature/larger-headline` and tap **Create**.
3. Check that the branch label changed. Make and commit your edits here.
4. To switch back, tap the branch name again and choose an existing branch. If switching fails because of local edits, preserve them before switching.

Making a branch in the editor changes the files an agent sees in the same folder. Pause other work there first.

## Set changes aside temporarily

Choose **Stash → Stash Changes…**, enter a short description and tap **Stash**. This puts aside tracked changes. New untracked files can stay in the folder. Check **UNTRACKED** before switching branches.

To resume, return to the intended branch and choose **Stash → Pop Stash (Apply & Drop)**. It tries to apply the newest stash and remove it after success. If there is a conflict, inspect the current changes and `git status` before trying again.

## Pull updates and push your commits

**Pull** brings changes from the remote branch into your current branch. **Push** sends local commits to the remote. Confirm the branch, repository and account before either operation.

1. Save work and commit or stash pending changes. Check **Git Config → Remote Origin URL**.
2. If your branch already tracks a remote branch, tap **Pull** and review the confirmation. Resolve any conflicts before continuing.
3. For a branch ready to publish, tap **Push**. Read the branch name and the number of commits if shown. A first push may create a tracking branch on `origin`.
4. Check **Git Push Successful** and open the repository on GitHub or GitLab to confirm the expected branch and commit.

Under **Git Config → Pull Rebase Strategy**, **Merge / Default** allows Git to merge divergent histories. **Rebase** replays local commits on the incoming branch, changing their IDs. **Preserve merges** attempts to retain merge structure while rebasing. If you're unsure, follow the repository's existing policy.

## Read an older version

Expand **COMMIT HISTORY**. Tap a commit to list its changed files, then a file to open the diff for that commit. Choose **Open Revision File (Read-Only)** to inspect the file as it was. To recover a paragraph, copy just that text into the current editable file and review the result.

## Avoid losing work when undoing changes

- **Unstage** and **Unstage All** change the selection for the next commit. Your edits stay in the working folder.
- **Discard** can permanently erase edits to a tracked file or remove an untracked file. Check the individual diff and make a copy first.
- **Discard All** in beta.11 can remove untracked files and directories too, including ones outside the **CHANGES** list. **Discard All Untracked** can permanently delete new files. These actions bypass the Files Recycle bin.

For mixed work from you and an agent, follow [Undo what an agent did](/docs/guides/undo-what-an-agent-did/) before using a discard action.

## Fix a failed commit, pull or push

**The wrong files appear.** Check the project path and branch. Save the editor tabs, then refresh Git. A new file may be ignored or in a separate nested repository.

**Git asks who you are.** Set the author name and email in **Git Config**. Signing into a repository service and naming the author of a commit are separate steps.

**Authentication failed or repository not found.** Check the remote address and the account on the machine containing your project. For HTTPS, confirm **Git identity → Set up git** in the provider's Settings page if offered.

**Push rejected.** Read the error first. A protected branch may require a new branch and a pull or merge request. If the remote has newer commits, review and integrate those changes first. Avoid forcing a push over someone else's work.

**Pull or stash reports conflicts.** Open **Terminal** in the project and run `git status`. Make a separate copy before editing conflicts. Resolve each file, stage the intended version and follow the operation-specific instructions Git displays. Avoid starting another pull or stash pop while the conflict remains.
