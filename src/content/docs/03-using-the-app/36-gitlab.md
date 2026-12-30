---
title: Connect GitLab or a self-hosted instance
sidebar: GitLab
description: Choose the GitLab domain, set up the CLI and Git identity, clone a group project and reconnect after a sign-in failure.
updated: 3.0.0-beta.11
---

Go to **Settings → Connections → GitLab**. The GitLab CLI (`glab`) lets Git and your tools use your GitLab account. You can connect to `gitlab.com` or your organization's GitLab installation.

A **GitLab host** is the website that stores your remote repositories. **Runs on** is the phone environment or computer running the CLI. Those can be different machines.

## Install GitLab CLI

1. Check **Settings → Connections** for the environment where your project will live.
2. Open **GitLab** and wait for the CLI check.
3. In local Termux, choose **Install glab** if shown. The package is called `glab-cli` and its command is `glab`.
4. If the page asks you to install on Ubuntu or a server, open **Install guide** and install the CLI on that machine. The on-screen commands depend on its operating system.
5. Tap **Refresh**. If the CLI is present but Git is missing, install Git on the same machine. In a local Termux tab, use `pkg install git`.

![Install glab on the machine that will work with the repositories.](/screens/b11-gitlab.webp "phone")

## Choose the host and sign in

1. On the sign-in page, keep **GitLab host** set to `gitlab.com` or enter your organization's domain, such as `gitlab.example.com`. Use the domain alone, without the project path.
2. Tap **Use host** when shown. To switch back, use **Use gitlab.com**.
3. Choose **Sign in with browser**. When **Your one-time code** appears, tap **Copy code & open GitLab**.
4. Check that the browser opened the intended GitLab instance and account. Paste the code you just requested, review the access and approve if appropriate.
5. Return to AntiGem. Open **GitLab account** and verify **Host**, **Username** and **Runs on**. Check **Git protocol** and the CLI version if you need to troubleshoot.

Treat the device code as private. If the domain or account is wrong, cancel before approving.

### Use a token instead

If **glab** does not support browser device sign-in, update the CLI or choose **Use a personal access token instead**. Check the selected domain, then tap **Create a token on GitLab**.

Beta.11 describes `api` and `write_repository` for full integration. A read-only repository token can cover clone and pull operations while leaving repository browsing or writing unavailable. Choose the smallest scope allowed by your organization for your task and set an expiration. Enter the value only in **Token**, then tap **Sign in with token**.

![Confirm GitLab host before choosing browser or token sign-in.](/screens/b11-gitlab-ready.webp "frame")

## Configure Git identity

1. Open **Settings → Connections → GitLab → Git identity**.
2. Check **Git uses your GitLab login**. If the helper is missing, tap **Set up git**. This links HTTPS operations on the selected GitLab domain to the CLI login.
3. Check **Commit name** and **Commit email**. Choose **Use private email** when available to use a GitLab-provided address. Tap **Save** after making changes.

GitHub and GitLab use the same Git author defaults for the current user on a machine. For a separate work address in just one project, use **IDE → Git → Git Config** with **Save as Global Config** off.

## Open a group project

1. Open **GitLab → Repositories**. Wait for the list of your personal, group and shared projects. Use **Search repositories** with the group or project name.
2. Tap a result and check its full group path. Use **Open on GitLab** to read the project page or **Copy clone URL** to save its address.
3. Choose **Clone and open**. In the clone dialog, confirm the HTTPS URL. Give it a new project name if a local folder with the same name already exists.
4. Tap **Clone** and check the destination in the log. Confirm the project in **IDE → Explorer** and choose the same path in a [new chat](/docs/using-the-app/projects/).

To publish changes, use the [Git panel](/docs/using-the-app/git/) to create a branch, review the diff and push. Follow the project's merge request process on GitLab.

## Fix sign-in, connection or push problems

**The host is invalid.** Remove repository and group paths. Check the domain spelling. A private instance may require access to an organization network from both the browser and the machine running `glab`.

**The code expired or the page keeps waiting.** Return to AntiGem after approval. Cancel and start another sign-in if the one-time code expired. Older versions of `glab` can lack the device flow. Use the token option above if appropriate.

**GitLab opens, but my project is missing.** Confirm the host and account. Reload the repository list. It searches projects where the account is a member. For a public project, try its HTTPS address directly in **Select Project → Clone repo**.

**Signed in, but git setup failed.** Check that Git is installed. In **Git identity**, tap **Set up git** when offered and check the connected account. An SSH clone address uses separate SSH credentials.

**Pull succeeds but push fails.** Verify your role, token permissions, branch rules and remote address. If the branch is protected, use a branch you have permission to push and request a merge.

**I changed machines or need a different account.** Return to the correct machine and tap **Refresh** first. To replace a saved login, choose **GitLab account → Sign out**, check the destination and confirm. Existing clones stay in place. Sign in again on the intended domain and recheck Git identity.
