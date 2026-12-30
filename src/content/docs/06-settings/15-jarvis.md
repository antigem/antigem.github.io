---
title: "Jarvis settings by task"
sidebar: "Jarvis"
description: "Choose the assistant, check setup and adjust speech, wake controls, approvals and task updates independently."
updated: 3.0.0-beta.11
---

Open **Settings → Jarvis**. Enable Jarvis and choose **Agent & model**. **Setup for this agent** checks the selected agent's tools. Repeat the check if you switch agents. Start with the [Jarvis setup guide](../05-power-features/01-jarvis.md).

![Turn on Jarvis here. Open Agent & model to check the selection.](/screens/b11-jarvis-settings.webp "frame")

## I want voice controls

Turn on **Floating button & voice** for the voice pages. Grant microphone access when using speech. Start with a button, then add a wake phrase or headset control only if you need hands-free use. Use **Listening & sending** to change recognition, pauses and interruption behavior. **Voice output → Test voice** checks playback separately.

If you hear repeated beeps, set **Wake Jarvis → Trigger** to **Button / tile / headset**, then try setting follow-up listening to **Never**. The speech service can still play system sounds.

## I want fewer interruptions

Review **Tasks & announcements**, **Approvals** and the rules for starting a fresh chat. Check **Jarvis chat → Context & memory** before including personal details. A quiet assistant can still have pending tasks. Inspect the board and each delegated chat before assuming work has stopped.

<!-- release reference -->

## On the main page

- **Floating button & voice** — Off = chat only: no floating button, no microphone, nothing read out loud. You use Jarvis in the Jarvis chats you open from the chat list (Jarvis tab → New Jarvis chat), by typing.
- **Turn on Jarvis** — A hands-free assistant for the whole app: talk to open projects and files, run and watch tasks, answer approvals, change settings, ask for help or your usage. Off by default; nothing listens until you turn it on.

## Agent & model

Which agent and model Jarvis talks to

**On this screen** Agent · Model

## Approvals

**On this screen** Approval policy

- **Let Jarvis change app settings** — Theme, chat font size, floating bubble and switcher, new-chat agent. Jarvis' own voice and listening options can always be changed by voice; approval and security settings never.

## Jarvis chat

Live context, fresh chats and Jarvis' memory

### Jarvis chat → Context & memory

**On this screen** Jarvis memory (Jarvis can edit this too)

- **Send live context with every message** — Screen, project, chat on screen, tasks, approvals and timers, so Jarvis rarely has to look them up.

### Jarvis chat → Fresh chat

**On this screen** Start a fresh chat after idle time · Start a fresh chat after this many messages · Start a fresh chat now

- **Carry the conversation over** — A new chat starts with the Jarvis memory note and the last lines of the old conversation.

### Jarvis chat → Visibility

**On this screen** Jarvis chats in the chat list

## Listening & sending

When your words are sent, send and cancel phrases, speech recognition

### Listening & sending → Follow-up

**On this screen** After Jarvis speaks, listen for your reply · Longest single message · Talking to other people nearby · Tones when the microphone opens and closes

- **Wait for a reply** — If you say nothing at all in this time, the microphone closes with a soft tone.

### Listening & sending → Interruptions

**On this screen** Speaking while Jarvis is still working

### Listening & sending → Recognition

**On this screen** Language (e.g. en, hi, es)

- **Speech recognition** — “This device” uses Android's recognizer and needs no sign-in. If the agent's dictation fails, Jarvis switches to the device for the rest of the session.

### Listening & sending → Voice shortcuts

**On this screen** End the conversation · Interrupt Jarvis' work (starts a message) · Quiet mode off · Quiet mode on · Repeat the last answer · Speak faster · Speak slower · Start a new session · Stop everything

- **Voice shortcuts** — Your own phrases that act at once, without asking the model, when you say them on their own (optionally with “Jarvis” or “please”). There are none until you add them, so a plain “okay” or “stop” in a conversation always goes to Jarvis like anything else.

### Listening & sending → When to send

**On this screen** Answers to Jarvis' questions · Cancel phrases · Pause before sending · Send phrases · Pause detection

- **Cancel with a phrase** — End with one of these and nothing is sent.
- **Send automatically when I pause** — Off: nothing is sent while you take a break to think. Say a send phrase or tap Send when you're done.
- **Send with a phrase** — End with one of these and it is sent at once (the phrase itself is not sent).

## Personality & you

- **About you and extra instructions** — Sent with the first message of every new Jarvis chat. When you change it (or the persona), the open chat is told with your next message. Jarvis' own memory note (Settings → Jarvis → Jarvis chat) is separate: Jarvis edits that one itself.
- **Jarvis speaks as** — The grammatical gender Jarvis uses for itself. It matters in languages like Hindi (“main kar rahi hoon” / “main kar raha hoon”). Pick a matching voice under Voice output.

## Screen & appearance

Screen on, the orb and what Jarvis shows

### Screen & appearance → Custom avatar

**On this screen** Needs you · Banner · Idle · Listening · Picture size in the orb · Speaking · Thinking

- **Import a folder** — Uses the pictures named idle, listening, thinking, speaking, attention and banner (PNG, JPG…), centred. Tap one afterwards to adjust it.
- **Custom avatar** — Your own picture instead of the robot on the orb, the panel and the Jarvis icons. Turn it off to see the robot again: your pictures are kept.

### Screen & appearance → During a conversation

**On this screen** Show what Jarvis heard and said · Vibrate when listening starts · Conversation view

- **Keep the screen on** — “While it's active”: while Jarvis listens, works or speaks, or a task runs. See Battery & background for screen controls during agent replies.
- **Orb while idle** — Drag the orb anywhere: it rests on the nearest edge. “Hidden” shows it only while Jarvis is active (use the tile, headset or wake phrase).
- **Show what Jarvis is doing** — A slim status line (“Checking the build…”) while it works.

### Screen & appearance → Outside the app

**On this screen** Allow

- **Float over other apps** — Outside AntiGem the orb floats over any app: tap it to talk, long-press it for the Jarvis panel. While Jarvis listens or speaks, its card shows at the bottom of the screen. Drag the orb onto the ✕ at the bottom to hide it until you talk to Jarvis in AntiGem again. Hidden during Antigravity voice calls.

## Setup for this agent

**On this screen** Optional: install the Jarvis skill · Allow microphone access · Check setup again · Selected agent

- **1. Add the Jarvis MCP server** — Required: these are the tools Jarvis controls the app with.
- **2. Let Jarvis' tools run without asking** — Otherwise every spoken answer would need an approval.

## Tasks & announcements

What Jarvis tells you about tasks and other chats

### Tasks & announcements → Announcements

**On this screen** Not for the chat I'm looking at

- **Also read the start of the reply** — For announcements without a model turn.
- **Say when any other chat finishes** — “&lt;chat title&gt; is done. Please check it.” for chats that are not Jarvis tasks.
- **Warn when the 5-hour usage is almost gone** — Once per window, at about 15% left (Claude Code).

### Tasks & announcements → Command center

**On this screen** When Jarvis sleeps or polls while waiting for its tasks

- **Autopilot gives up after** — With autopilot on, Jarvis is nudged to continue whenever it stops while the mission is unfinished and nothing runs. Nudges in a row without progress pause it.
- **Collect news before sending it** — Whatever comes in meanwhile, and everything that finished while Jarvis was busy, goes to it together in one message.
- **Command center** — Open the Jarvis tab in the chat list and tap “New Jarvis chat” to type to Jarvis like in any chat. Give it a big job: it writes a mission (goal, done-when, steps), creates teams of agents (e.g. builders and reviewers), hands out tasks in parallel, checks what comes back and keeps going. The strip above the input shows the mission, the teams' tasks and the switches below.
- **Read replies out loud in new Jarvis chats** — Applies to new chats. Each chat has its own voice switch.

### Tasks & announcements → Task results

**On this screen** Approvals inside tasks · Report a task with no progress after · When a task finishes, fails or gets stuck

## Voice output

**On this screen** Test voice · Sample text

- **Quiet mode** — Jarvis shows its answers on the card instead of saying them (meetings, night). Also in quick settings (tune icon).

### Voice output → Delivery

**On this screen** Speed · Pitch

- **Speak progress updates** — Jarvis says a short line while a long step runs.

### Voice output → Engine

**On this screen** API key · Language · Voice · Test voice · Voice engine · Base URL (default https://api.openai.com/v1) · Add Bearer before the key · Audio bitrate · JSON request body · Browse voices · Speech endpoint · API key header · Browse only my workspace voices · Speech model · Base64 audio field · Sample text

## Wake Jarvis

**On this screen** Add to home screen · Trigger · Wake phrase matching · Wake phrases

- **Hands-free mode** — Keeps Jarvis' microphone service running so the wake phrase and the headset button work with the screen off or another app open. A notification shows its state with Talk / Send / Stop.
- **Headset button** — With hands-free on, press once to talk or send. Double-tap to wake Jarvis when idle or stop it when active. Works while no music app holds the button.
