---
title: Connect GitHub and open a repository
sidebar: GitHub
description: Install the GitHub CLI, sign in with a browser or token, choose a commit author and fix private repository access.
updated: 3.0.0-beta.11
aliases: ["github", "github login", "github token"]
---

Open **Settings → Connections → GitHub**. You can clone a public repository by HTTPS without connecting an account. Connect GitHub if you want to browse your repositories, work with private code or push commits using your account.

Three parts work together.

- **Git** tracks changes in your project.
- **GitHub CLI** (`gh`) connects the machine running your tools to your GitHub account.
- **Git identity** supplies the name and email recorded on new commits.

Your coding agent's login and Antigravity cloud repository access have their own setup. Connecting GitHub here can give commands in the IDE, terminal and agent sessions access to repositories as your account. Review any request to push changes, create issues or publish a pull request.

## Install the tools on the right machine

1. Check **Settings → Connections**. Decide where you want to keep the project. A login inside your phone's Termux environment applies there. Other environments can have independent logins.
2. Open **GitHub**. Wait while AntiGem checks for the command-line program.
3. If **GitHub CLI not installed** appears on the phone's Termux environment, tap **Install gh**. Review the installation log if it stops.
4. For Ubuntu or a server, follow **Install guide** on that machine. On Debian or Ubuntu with the packages available, the commands below install both tools.
5. Return to **GitHub** and tap **Refresh**. Once `gh` is available, continue to sign-in or review the account already shown.

```bash title="Debian or Ubuntu terminal"
sudo apt update
sudo apt install git gh
```

If AntiGem reports that Git itself is missing in local Termux, open the local [Terminal](/docs/using-the-app/terminal/) and run `pkg install git`. A terminal set to SSH may be connected somewhere else. Check the session before installing.

:::gallery
![Check the machine first. Install gh makes the GitHub command-line tool available there.](/screens/b11-github.webp "phone")

![The page changes to Not signed in when the CLI is ready. Sign in with browser starts authorization.](/screens/b11-github-ready.webp "phone")
:::

## Sign in with your browser

1. Under **Sign in to GitHub**, tap **Sign in with browser**.
2. Wait for **Your one-time code**. Tap **Copy code & open GitHub**.
3. On GitHub's device authorization page, check the domain and account. Paste the code from this request. Review the requested access before approving.
4. Return to AntiGem and let **Finishing sign-in and setting up git…** complete.
5. Open **GitHub account**. Check **Username** and **Runs on**. **Open profile** lets you confirm which account you connected.

Only authorize a code you requested yourself. Keep the code, approval screen and tokens out of chats, screenshots and support reports.

The account page can also show **Token scopes** (what the login permits), **Token stored in**, **Git protocol** and the installed CLI version. If a login already exists, the setup and sign-in actions give way to **GitHub account**, **Git identity** and **Repositories**.

## Use a personal access token

If your organization requires a token or the browser flow is unavailable, start under **Sign in to GitHub**.

1. Tap **Use a personal access token instead → Create a token on GitHub**.
2. Review the repositories, permissions and expiration. Choose only the access you need. Beta.11's help lists `repo` and `read:org` for classic tokens and `workflow` for changes to GitHub Actions workflows. A fine-grained token can limit access to selected repositories.
3. Return to AntiGem, enter the token in **Token** and tap **Sign in with token**. Keep it out of repository URLs, chat prompts and command history.
4. Open **GitHub account**, then **Repositories**, to check the account and access you expected.

![Expand the token alternative only if needed. Check the scopes and keep the token private.](/screens/b11-gh-token.webp "phone")

## Set up Git and choose a private commit email

1. Open **Settings → Connections → GitHub → Git identity**.
2. Check **Git uses your GitHub login**. If **Set up git** appears, tap it. This configures Git to use the CLI login for HTTPS operations.
3. Under **Commit identity**, review **Commit name** and **Commit email**. AntiGem can fill missing values from the signed-in profile.
4. To keep a personal address out of new commits, tap **Use private email** and check the suggested address.
5. Tap **Save** if you changed anything. These are Git defaults for this user on the current machine. For one repository, use **IDE → Git → Git Config** and leave **Save as Global Config** off.

Changing your name or email affects future commits. It does not change past commits or grant write access to a repository.

## Find and clone a repository

1. Open **GitHub → Repositories**. Use **Search repositories** for a name, description or language. **Reload repositories** updates the list. Tap **Show more** to see additional entries.
2. Tap a repository and check the full owner and name. A **Fork** is a separate copy. An **Archived** repository may be read-only.
3. Choose **Open on GitHub** to inspect it, **Copy clone URL** for the HTTPS address, or **Clone and open** to open the clone dialog.
4. Check **Repository URL**. Optionally enter a new folder name under **Project name (optional)**. Tap **Clone** and read the progress log.
5. Confirm the new folder in **IDE → Explorer**. For a chat, open **Select Project** in a fresh draft and select the cloned path.

Next, try the [read-only project tour](/docs/guides/start-from-github/) or [make your first Git commit](/docs/using-the-app/git/).

## Sign out or reconnect

To change accounts, open **GitHub account → Sign out**. Check the named environment before confirming. Existing cloned folders remain there. Commands relying on that CLI login will need a new sign-in for private or write access.

If a login stops working, confirm the host first and tap **Refresh**. If the saved GitHub login is invalid, sign in again on the original host. Recheck **Git identity** and reload **Repositories** before retrying a failed transfer.

## Troubleshooting

**Install failed.** Read the last lines of the log. In local Termux, check storage and the [package mirror](/docs/using-the-app/terminal-settings/), then retry. You can also run `pkg install gh` interactively in a Termux tab to see any package prompts.

**The browser never returns or the code expired.** After approval, return to AntiGem manually. If the code has expired, cancel the old request and start **Sign in with browser** again. Use the new code.

**Signed in, but git setup failed.** The account may already be connected. Check Git is installed on that same machine, then open **Git identity** and tap **Set up git** if shown.

**A private repository is missing.** Check the username and the repository owner's name. Refresh the list, verify the account can open that repository in a browser, then check the token's repository selection and any organization authorization requirements.

**Cloning worked but pushing fails.** Read access may be all the account has. In **IDE → Git → Git Config**, check **Remote Origin URL**. GitHub's HTTPS helper applies to HTTPS remotes. An SSH remote uses its own SSH authentication. Check branch protections and read [Fix a failed push](/docs/using-the-app/git/#fix-a-failed-commit-pull-or-push).
