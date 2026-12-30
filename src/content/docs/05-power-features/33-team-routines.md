---
title: "Manage routines, notifications and member memory"
sidebar: "Team routines & memory"
description: "Schedule a member’s work, diagnose missed runs, choose quiet hours and control what carries over to the next conversation."
updated: 3.0.0-beta.11
---

A **routine** asks a Teams member to repeat an instruction at chosen times. Each run creates a task. AntiGem must be running, either open or with its ongoing service notification present. Choose a [member](/docs/power-features/teams/) with the access and work folder needed for the instruction.

## Create a routine

1. Open **Teams → More → Routines**. Turn on **Run routines** and tap **New routine**.
2. Choose **Member** and supply a **Name**, such as *Weekly README check*.
3. In **What to do each time**, try “Read README.md and report any changed setup steps since the last review. Quote the relevant line. Leave the project unchanged.”
4. Under **When**, choose **Weekly** and the weekday, then set **Time (HH:mm)** on the 24-hour clock. Use **Once** for an initial one-time request. Enter a future date as `yyyy-MM-dd`.
5. Choose **Post results in**. Use the member's routines chat or an available group or team conversation. Check who can see that conversation.
6. Choose **Notify me** if you want an alert. Review **Also during quiet hours** if offered. Tap **Save**.
7. Find the routine in the list. Check its next run. For an immediate run, tap its **⋮ → Run now**. This starts real work and may use credits.

**Every day**, **Weekdays** and **Weekly** use the displayed time. **Every few hours** takes a whole number from 1 to 24. A one-time entry can show **Done (it ran once)** after its scheduled time. Look at the actual status and work chat for the outcome.

### Review or stop a routine

Open **Teams → More → Routines**. Check the **Next** and **Last** lines for the selected member. The **⋮** menu includes **Edit**, **Run now**, the results chat when available and **Delete**.

Turn the switch beside a routine off to pause it and on to resume. Turn **Run routines** off to suspend automatic runs across the list. Deleting a routine stops future runs and leaves its previous results in chat. For a task already in progress, open **Teams → Tasks** and check whether you need to [cancel that task](/docs/power-features/team-tasks/#pause-cancel-retry-or-reassign).

### A routine never ran or didn't post

- Confirm the routine and the master **Run routines** switch are both on. Imported routines start paused. Confirm the device time, selected days and next due time.
- A run while AntiGem is closed is skipped by default. With **Run a missed routine later** on, the newest missed run may be picked up once within 12 hours of its due time. Older missed occurrences don't all replay.
- Check for a paused member, a previous run still going, a disconnected agent, quiet hours, low battery, battery saver, a hot phone or an exhausted [team budget](/docs/power-features/team-tasks/#limit-model-use-and-permissions). Inspect the **Last** line for a reason.
- This release allows up to 20 routines and checks a 24-run daily limit per routine for scheduled runs. A manual **Run now** can proceed despite schedule or quiet-hour restrictions. Check the time and cost first.
- The member can report `NOTHING NEW` when nothing changed since the previous run. In that case, AntiGem skips the chat post. Check **Tasks** and **Activity** before retrying.
- If **Notify me** was off, look for an unread result in the destination chat. An alert can also be muted by the chat or Android notification settings.

![Routines, import, export, Settings and Pause everyone are in the menu at the top of Teams.](/screens/b11-team-options.webp "phone")

## Set quiet hours

Open **Settings → Teams → Notifications**.

1. Choose **Smart** for your requested replies, results and pending decisions, **Only when work waits on me** for blockers, or **Off**. Members talking among themselves stay quiet.
2. Enable **Quiet while Do Not Disturb is on** to follow the device setting. Turn on **My own quiet hours** for a personal schedule. Use **From (HH:mm)** and **To (HH:mm)**. For example, 22:00 to 07:00 runs across midnight.
3. Decide whether to **Still tell me when work waits on me**. Turn this on if a blocked approval should reach you during quiet hours.
4. Turn on **Morning summary** and set **Time (HH:mm)** if you'd like one quiet notification about activity since the previous summary. It appears only when there was news and AntiGem is running.

For one group, open **More** in that chat. Choose **Mute for 1 hour**, **Mute for 8 hours** or **Mute until I unmute**. Use **Unmute** to restore alerts. For general Android channel issues, see [Notifications](/docs/using-the-app/background-and-notifications/).

![Check notification mode and quiet hours. The preview describes the current choices.](/screens/b11-team-alerts.webp "frame")

## Review what members learn

Open **Teams → People → member → Growth**. Check **Learns from feedback**. In a group or team chat, tap or hold a reply and use **Good**, **Not good** or **Tell [name] what was wrong**. For instance, write “The setup steps need to say which machine receives the file.” Feedback reaches that member on a later turn. It does not start a new job immediately.

- Turn on **Ask me before keeping a lesson** to review proposed lessons in **Needs you**. You can keep, edit or reject them.
- In **Growth**, review **Lessons** for habits, **About people** for notes on colleagues and you, and **Memory** for facts the member saved. **Edit** a section and **Save** your corrections.
- Under **History**, use **Undo** on a recorded change where available. The profile's **More → Praise** sends positive feedback. **Reset growth** clears lessons and notes about people while retaining memory. Review **History** to undo a reset.

### What every member knows

Open **Settings → Teams → What members know about you**. Remove lines that no longer apply. **Import from Agent Memory** previews a copy of short excerpts from global notes. Review the count and intended audience before confirming. Project notes and previously imported names are skipped. The originals stay in Agent Memory, so review both places if you later remove sensitive details.

![Review what every member can receive before importing personal notes.](/screens/b11-team-context.webp "phone")

## Start fresh with a summary

When a long conversation resumes after a break, the model may need to process a large history again. A fresh chat starts from a summary and selected recent material. Summaries can omit important details, so save crucial decisions in team notes or restate them before high-impact work.

1. Open **Settings → Teams → Fresh chats**. Choose **Change** beside an agent or **Add a model** for an exception. Pick the agent, then the model or exact **Model ID**.
2. Under **When to start fresh**, choose **Always continue**, **Always start fresh** with its idle interval, or **Smart**.
3. For **Smart**, use **Idle minutes** and **At least this many tokens**. **Add rule** creates another condition. The first matching rule starts fresh. **Always continue below (tokens)** protects short histories. Set **Hard limit** for a maximum without waiting for idle time, or use zero to turn that limit off.
4. Under **Applies to**, select your direct chats, groups and team chats, members' side chats or tasks as needed.
5. In **Carry over**, choose summary size, last lines kept and whether to include activity elsewhere, open tasks and matching notes. Leave the summary model blank for the member's model. Enable **Show when a chat started fresh** if you want a visible indication.
6. Tap **Save**. A member's own rule takes precedence, then the model rule, then the agent default. Use **Back to defaults** to reset a rule or **Remove card** for a saved model exception.

To start fresh just once, open the member conversation and choose **⋮ → Start fresh now**. The next message continues with the summary. If a rule won't save, check for a missing model, a duplicate model rule or an edit made while the page was open. Reopen the saved rule before applying changes again.

For sidebar visibility, use **Settings → Teams → Chats in history → Show team chats in the chat list**. Direct conversations you started with a member remain listed. The switch controls additional chats made by members.
