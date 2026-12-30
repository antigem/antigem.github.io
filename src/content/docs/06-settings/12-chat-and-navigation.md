---
title: "Chat and navigation controls"
sidebar: "Chat & navigation"
description: "Make a page easy to reach, choose which parts of a reply to show and decide how follow-ups are delivered."
updated: 3.0.0-beta.11
---

Open **Settings → Chat & navigation**. Start with one change. Use the page preview where available, then go back to the main chat to try it.

![Message display and layout are separate groups on this page.](/screens/b11-chat-navigation.webp "frame")

## Bring a missing button back

- **Agent picker** changes the compact selector or icon row in a new conversation. Enable **Show control chips above the message box** for quick access. Actual choices still depend on the agent.
- **Header shortcuts** controls which tools can appear near the top. **Sidebar** controls history grouping and icons. [Organize conversations](../03-using-the-app/03-chat-history.md) to change folder assignments.
- **Bottom navigation** offers **Bottom bar**, **Floating pills** or **Both**. Keep three or more pages selected. Drag their handles to reorder. To pin a chat, use the conversation menu in the sidebar. A chat shortcut doesn't count as one of the three pages.
- **Navigation pills** lets you set the shape, position, tap action and page order. Try a two-finger tap for Pages when enabled. With TalkBack, use the focused tab's **Pages** action. The main navigation controls disappear while Settings is open.

:::gallery
![Pick header shortcuts and preview their placement.](/screens/b11-header.webp "frame")

![Compare the compact menu with the icon row. The control chips are a separate choice.](/screens/b11-picker.webp "frame")

![Change filters and labels in the sidebar preview.](/screens/b11-sidebar-settings.webp "frame")
:::

## Change the reading or sending experience

Open **Agent steps** to expand or fold tool output and **Message details** for information beneath a reply. Use **Jump to bottom** to move the button away from text. **Links** controls chat links. **Read aloud** controls playback, while Jarvis has its own speech settings.

Before switching on [queue persistence](../03-using-the-app/14-message-queue.md), choose how sends should work while busy or disconnected. For [math and diagrams](../05-power-features/16-stem-and-diagrams.md), try a supported example before relying on a diagram from a model.

:::gallery
![Show Message Stats adds counters. Show cost is a separate switch.](/screens/b11-message-details.webp "phone")

![Try expanding the preview before setting the fold threshold.](/screens/b11-agent-steps.webp "phone")

![Set the position and fade behavior of the jump button.](/screens/b11-jump.webp "frame")
:::

<!-- release reference -->

## Agent picker

New chat layout, icon colors and controls above the message box

**On this screen** Show control chips above the message box · Agent picker · Use color in the icon row

## Agent steps

**On this screen** Try expanding · Fold after (steps in a row)

- **Group Agent Steps** — Runs of thinking and tool calls in a row fold into one pill that shows the progress; tap it to see the steps. Off: every step is its own tile.

## Bottom navigation

**On this screen** Chat · Notes & To-dos · Teams · Terminal · Network Interceptor (capture apps' traffic) · Private Space (passwords and keys) · Haptic feedback · Hide with keyboard · Try the bottom bar · Bar size · Navigation style · Files (file explorer) · IDE (Code Editor) · Run (build & run commands) · Web Browser

- **Pinned pages and chats** — Keep at least 3 pages. Drag to reorder. Tap a chat icon to change it or uncheck the chat to remove its shortcut.

## Header shortcuts

**On this screen** Notes & To-dos · Terminal · Files (file explorer) · IDE (Code Editor) · New Chat · Run (build & run commands) · Web Browser

- **Chat header icons** — The first available shortcut appears beside More when space allows. More stays at the end and contains the remaining shortcuts.

## Jump to bottom

Position, opacity, idle fade and height above the input box

**On this screen** Done · Try fade · Background opacity · Height above input · Fade after · Idle opacity · Position · Preview · Reset · Distance from edge

## Links

- **Open chat links in** — Choose whether tapping a web or localhost link in chat asks, opens in AntiGem's browser, or opens externally

## Math & diagrams

Chemistry, graphs, geometry, simulations, circuits and offline Mermaid in chats

**On this screen** Chemical equations · Function plots · Interactive geometry · Molecule structures · Offline Mermaid · Physics simulations · TikZ, circuits & figures · Preview format · What to use

### Math & diagrams → Agent instructions

**On this screen** Show exactly what is sent

- **Tell agents about these blocks** — Global context · first message of each chat

### Math & diagrams → Offline bundle

SmilesDrawer, function-plot, JSXGraph, Matter.js, TikZJax (TeX with circuitikz, pgfplots, chemfig) and Mermaid, at fixed versions, from AntiGem's GitHub release. Checked against a fixed checksum, then kept in the app's private storage.

**On this screen** Cancel · Remove · Clear TikZ cache · Download bundle · Offline bundle

## Message details

- **Show Message Stats** — Token counts, cache percentage and time under each reply (tap them for the details)
- **Show cost** — What each reply cost, when the agent reports it (Claude Code, OpenCode). The details always show it

## Message queue

**On this screen** When sending while Codex replies · Delay before sending

- **Send automatically** — Send one message after each reply while this chat is open. Turn off to send items manually.
- **Enable message queue** — Keep follow-ups in AntiGem while the agent works. Turn off to use each agent’s usual behavior.
- **Pause after an error** — Review a failed reply before the next message goes out.
- **Pause when I stop a reply** — Keep the remaining messages on hold until you resume.
- **Keep queued messages after restart** — Save on this device. Restored queues start paused for review.

## Navigation pills

Floating switcher, edge handle, page overview, size and lock

### Navigation pills → Main pill & icons

**On this screen** Icon direction · Page icons · Handle design · Expansion layout · Expanded icon size · Idle opacity · Pill style · Floating pill size · Try handle

- **Auto-collapse** — Automatically collapses into a small handle after inactivity
- **Pill symbol** — The icon on the small handle when the switcher is collapsed
- **Edge handle size** — Size of the right-edge tab and arrow, making it easier to tap and slide

### Navigation pills → Pages & order

Show, hide and reorder pages

**On this screen** Chat · Notes & To-dos · Teams · Terminal · Network Interceptor (capture apps' traffic) · Private Space (passwords and keys) · Visible pages and order · Files (file explorer) · IDE (Code Editor) · Run (build & run commands) · Web Browser

### Navigation pills → Position & lock

**On this screen** Reset main pill to right center · Pill to preview

- **Keep above the input box** — While typing, keep the pills above the chat input instead of just above the keyboard.
- **Lock the pills in place** — Dragging the floating pills moves nothing. The lock button in the open switcher turns this on and off too.
- **Long-press pill to lock** — Hold the collapsed pill to lock or unlock its position
- **Lock hold duration** — How long to press and hold before locking or unlocking, so dragging does not trigger it
- **Show lock button beside page icons** — Show the lock icon inside the expanded pill to lock or unlock its position

### Navigation pills → Tap action & overview

**On this screen** Overview layout · What a tap opens

- **Remember scroll position** — Opens where you left it. Off: it always opens at the top.
- **Overview pill size** — The overview's own pill and its icon
- **Two-finger tap** — Tap anywhere with two fingers to open or close the overview. Off while TalkBack is on.

## Read aloud

Voice, language and text-to-speech services for replies and selected text

**On this screen** API key · Language · Voice · Playback speed · Pitch · Test voice · Voice engine · Base URL (default https://api.openai.com/v1) · Add Bearer before the key · Audio bitrate · JSON request body · Browse voices · Speech endpoint · API key header · Browse only my workspace voices · Speech model · Base64 audio field · Sample text

## Sidebar

**On this screen** Folder filter · Group chats by · Folder icon colors · Chat counts in folders · Drag handles in folder view · Folder icons · Folder names under chat titles · Running counts in folders · Show agent icons on chats · Show agent names · Show project names · Show time since last activity · Icons in the All chats menu · Show agent filter row

- **Back up chat folders** — Contains folder names and chat IDs from this device. Chat messages and files are excluded.
- **Restore chat folders** — This replaces all folder names and assignments on this device, including those for other accounts and hosts. Chats and projects stay unchanged. Only restore a backup you trust.
- **Use color for chat icons** — Turn on Show agent icons on chats first.
- **Use color in the agent filter row** — Turn on Show agent filter row first.
