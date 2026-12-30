---
title: "Team budgets, memory and alerts"
sidebar: "Teams"
description: "Limit independent work, decide when a member starts fresh and control what carries into a new conversation."
updated: 3.0.0-beta.11
---

Use the [Teams page](../05-power-features/17-teams.md) to create and message members. Use **Settings → Teams** to choose how those conversations behave.

1. In **Budget & permissions**, set a daily limit for work members start. Zero means no limit. An independent-work limit does not cap your provider's entire bill.
2. Review **What members know about you**. Keep secrets out of shared context. Choose which conversations appear under **Chats in history**.
3. Under **Fresh chats**, decide when an old conversation should be replaced by a new one. Inspect **Model rule** from the top. The first matching rule can decide the outcome. Check the model ID and which kinds of chat it applies to.
4. In **Carry over**, decide how much recent text, summary, notes or unfinished work should follow a member. More context can mean more tokens. A summary can lose detail.
5. Under **Notifications**, review quiet hours and Do Not Disturb. If a task seems stalled, open the team and check **Needs you** for a question or approval.

![Open Teams takes you to members and conversations. The rows below change team behavior.](/screens/b11-teams-settings.webp "phone")

![Each agent can have different rules for carrying work into a fresh conversation.](/screens/b11-team-fresh.webp "frame")

<!-- release reference -->

## Budget & permissions

**On this screen** Always allowed · Turns a day for work members start (0 = no limit)

- **Daily budget** — When it is used, members stop starting work on their own (handing out, side chats, routines); your own chats and tasks go on.
- **Fewer questions for a while** — Never above a member's highest level. Actions that reach outside (push, send, publish, pay) always ask.

## Chats in history

- **Show team chats in the chat list** — Chats members make themselves (groups, tasks). Your own chats with members are always listed. They never notify.

## Fresh chats

**On this screen** Add a model

- **Fresh chats** — AI providers keep a chat's start ready (cached) only for a while, and nobody says exactly how long. After that, continuing a long chat reads the whole history again at full price. Here you decide, per agent, when a member's chat continues in a fresh chat that starts with a summary instead. The member still knows everything through the summary, its memory and its activity.

### Fresh chats → Model rule

**On this screen** Save · When to start fresh · Choose a model · Choose an agent or model rule · Add rule · Always continue below (tokens) · Applies to · Back to defaults · At least this many tokens · Groups and team chats · Hard limit (tokens, 0 = off) · Idle minutes · Members' side chats · Model ID · Remove card · Rules (the first match starts fresh) · Tasks · Your chats

### Fresh chats → Model rule → Carry over

**On this screen** Save · Choose an agent or model rule · Last lines kept · Matching notes · Model that writes the summary (empty: the member's) · Open tasks · Show when a chat started fresh · Summary size (tokens) · The fresh chat also gets · What it did elsewhere

## Notifications

**On this screen** From (HH:mm) · My own quiet hours · Quiet while Do Not Disturb is on · Time (HH:mm) · To (HH:mm)

- **Morning summary** — One quiet notification at this time with what happened since the last one, only if something did (while AntiGem is running).
- **Notifications** — Smart: replies and results you asked for, and anything that waits on you. Members talking among themselves never notify.
- **Still tell me when work waits on me** — During quiet hours. Everything else waits for one summary at the end.

## What members know about you

**On this screen** What members know about you

- **Import from Agent Memory** — Copies your global Agent Memory notes into what every member knows about you. Each memory is copied once; remove any line below.
