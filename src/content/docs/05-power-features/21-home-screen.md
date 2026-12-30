---
title: "Open chats and run scripts from your home screen"
sidebar: "Widgets & shortcuts"
description: "Add a live chat widget, arrange Quick actions, pin a conversation or start a local script from the launcher."
updated: 3.0.0-beta.11
---

Open **Settings → Home screen** in AntiGem. A **widget** shows information or several buttons in one area of Android's home screen. A **shortcut** is a single icon for one action. Your launcher decides which placements and sizes it supports.

## Add a widget

1. Open **Home screen → Widgets**. Tap **Add** beside **Chats**, **Quick actions** or **Scripts** and confirm the placement with Android.
2. If **Add** is absent, hold an empty area on your Android home screen, choose **Widgets → AntiGem**, then drag a widget into place.
3. Pick its options when prompted and tap **Done**. Hold the widget to resize it. On Android 12 or later, compatible launchers can also let you change the setup from this menu.
4. If you see **Open AntiGem once**, open the app and let your chats load before returning to the launcher.

:::gallery
![Start from Widgets to see which types you can add.](/screens/b11-widgets.webp "frame")

![Hide chat names changes the widget preview as well as the text shown on the launcher.](/screens/b11-widget-look.webp "phone")
:::

### Chats

Choose **All chats** for pinned conversations followed by recent ones. **Pinned chats** shows only conversations marked **Pin to top** in the [sidebar](/docs/using-the-app/chat-history/). A bottom-bar shortcut alone won't populate this widget. Select an agent to limit the list to that agent.

Tap a chat to reopen it or **+** to start a new one. A widget filtered to a specific agent starts a chat with that agent. Check the working and finished indicators when returning to a task.

### Quick actions

Choose buttons such as **New chat**, an enabled agent, **Terminal**, **Browser**, **Code**, **Files**, **Notes**, **Run**, **Float chat**, **Voice call**, **Jarvis** or **Settings**. You can also include a [chat preset](/docs/using-the-app/chat-presets/), individual [Mini Apps](/docs/power-features/mini-apps/), **Quick actions** or **Voice notes**.

Tap **+** beside an action under **Add**. Move it up or down in the selected list. Remove buttons you don't need, keeping at least one. Use **Show names under the buttons** for labels, then **Done**. Only as many as fit are displayed. Put important buttons first or enlarge the widget.

The voice-notes shortcut opens the library. Tap **Record** yourself to start recording. Reconfigure after renaming or removing a preset or Mini App. A button doesn't grant extra app permissions.

![Choose what the Quick Settings tile opens. This is separate from granting permissions.](/screens/b11-quick-actions.webp "frame")

### Widget look and privacy

In **Settings → Home screen → Widget look**, choose **AntiGem theme** or **Wallpaper colors** where available. Choose **Solid** or **Glass** for the background. Enable **Hide chat names** to replace titles with a generic agent label and hide reply previews. Use this on a home screen other people can see.

## Pin one chat or action

- Open **Home screen → Chat shortcuts → A chat on the home screen → Choose a chat**. Select the conversation and confirm the launcher prompt. You can also hold a sidebar chat and choose **Add to home screen**, or hold the open chat's title in the main app.
- Under **Chat shortcuts → Shortcuts**, choose an action to pin directly. **Pin Quick actions** and **Pin Voice notes** provide dedicated shortcuts.
- In **Home screen → App icon menu**, enable **Newest chats**. Long-press the AntiGem launcher icon to see recent chats. Where supported, drag a menu entry onto the home screen to keep it. The launcher can limit how many entries appear.
- For a dedicated terminal launcher, enable **Home screen → Terminal icon → Separate Terminal App Icon**. Under **Launcher Icon & Name Style**, choose **AntiTerm** or **Termux**. Both open AntiGem's terminal. Turn the switch off to hide the extra launcher entry.

Chat shortcuts can follow a renamed conversation. If a chat was deleted, remove its gray or inactive icon. Removing a shortcut in Android leaves the conversation alone.

:::gallery
![Choose the destination of a pinned launcher icon.](/screens/b11-shortcuts.webp "frame")

![The preview shows the long-press app menu, which is separate from the launcher shortcut.](/screens/b11-app-icon.webp "phone")
:::

## Scripts

Scripts are command files you can start with one tap. Review every line before adding one. Use a local terminal on this device and the correct environment. A remote PC or server project can have a different home directory.

![Use Make the folders when you first set up local launch scripts.](/screens/b11-scripts.webp "phone")

### Try a harmless local script

1. Open [Terminal](/docs/using-the-app/terminal/) and finish local setup if prompted. In **Settings → Home screen → Scripts**, tap **Make the folders** if offered.
2. Using Files and the editor in AntiGem's own home folder, create a file named `show-date.sh`. Save the two lines below.
3. Go back to **Home screen → Scripts → Add a script**. Browse to `show-date.sh`. Pick a name that is unique, contains no slash and doesn't start with a dot.
4. Choose **Opens a terminal tab** so you can read the output, then tap **Add**. This creates a link to your file and leaves the original in place.
5. Use **Add icon** beside the script or add the **Scripts** widget. Tap the script and look for the current date in the terminal.

```bash
#!/usr/bin/env bash
date
```

### Run in a terminal or in the background

| Location in the active environment | What happens |
| --- | --- |
| `~/.shortcuts/` | Starts the script in a terminal tab. Choose this for interactive commands. |
| `~/.shortcuts/tasks/` | Starts a background run. Tap the completion notification to see its output. |
| `~/.shortcuts/icons/` | A matching `<name>.png` supplies an icon for a script shortcut. |

The first line can select an interpreter, such as `#!/usr/bin/env python3` for a Python script. It must be available in that environment. Otherwise ordinary script files use Bash. For a script that needs no input, choose **Runs in the background** while adding it. Check the [Run page](/docs/using-the-app/run/) for background work.

A shortcut whose underlying file is on shared storage is rejected because another app could change it. Review and copy a trusted file into your private home first. When using [Ubuntu chroot](/docs/power-features/ubuntu-chroot/), the shortcuts belong to Ubuntu's user and run there. Refresh the list after changing scripts.

### Put a script in the app icon menu

In **Scripts**, tap **⋮** beside the script and choose **In app icon menu** on supported launchers. Remove unused entries in **App icon menu** to make space. For a script added as a link, **⋮ → Remove** removes the link and keeps the original file.

On Android 11 or later, a compatible phone can also expose scripts in **Quick Settings → Device controls → Add controls → AntiGem**. Unlock the phone before using a control. If Android prevents the app from opening itself, tap the notification to open the terminal.

## Repair a shortcut or widget

- **No pinned chats.** In the sidebar, use **Pin to top** on an existing conversation. Check the widget's agent filter too.
- **Buttons are missing.** Resize the widget, move those actions toward the front and check that the corresponding agent is enabled.
- **A script is missing or was renamed.** Tap **Look again** in Scripts or refresh on the widget. Check the original file, its link and the current environment. Recreate the shortcut if the path changed.
- **A script won't run.** Verify **Settings → Terminal → Terminal connection** points to a local terminal and that the original phone environment is active. Don't change a running agent's host merely to test a shortcut.
- **An old shortcut is rejected.** Remove it in Android and add it from the current app.

If you suspect that a home-screen link has leaked, go to **Home screen → Shortcut security → Link key → New key**. Review the prompt before confirming. AntiGem refreshes supported Android 8 and newer shortcuts and widgets. Android 7 shortcuts need to be added again. This is the key for launcher links, separate from the credentials used by your agents.

To share into a conversation from another app, see [Android sharing](/docs/using-the-app/attachments/). To expose a home folder in Android's file picker, review **Settings → Data & recovery → File picker** and [Files and notes](/docs/using-the-app/files-and-notes/).

![Replacing the link key affects existing shortcuts. Read the warning before continuing.](/screens/b11-security.webp "phone")
