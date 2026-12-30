---
title: "Follow a Jarvis task from plan to result"
sidebar: "Jarvis tasks & approvals"
description: "Create a mission, inspect delegated chats, answer a request, pause Autopilot and stop the right task."
updated: 3.0.0-beta.11
---

A Jarvis **mission** describes the outcome and the steps to reach it. A **task** is a piece of work in its own agent chat. You can talk to Jarvis while those chats run. The mission board is where you see which one needs attention.

## Start a small mission

1. Complete [Jarvis setup](/docs/power-features/jarvis/). Choose a sample project with a README. Check **Settings → Connections** and the working folder before requesting any file access.
2. Open **Sidebar → All chats → Jarvis → New Jarvis chat**. Choose a configured coding agent and model. Pick the intended project in the header.
3. Send a bounded request such as the one below. Mention the project by name if several projects are open.
4. Tap the strip above the message box, **Show the board**. Check **Mission**, **Done when** and the planned steps. If it only produced text, ask Jarvis to record the mission on its board and start the requested task.

> Create a mission to review this project's README for a beginner. Start one read-only review task. Ask the reviewer to quote one unclear instruction and suggest a rewrite. Finish when you have the quote and the rewrite. Leave files unchanged and do not run commands.

A task can use a different agent or model from the main conversation. Each worker can incur provider charges. Start with one review. If you need different reviewers, describe their roles and the output each should return. For reusable members with their own profiles and routines, see [Teams](/docs/power-features/teams/).

## Follow work and check the result

- The strip shows the mission, completed step count and a progress bar when steps exist. Use **Show the board** or **Hide the board** to expand or fold it.
- Under **Teams**, inspect the assigned agent, model and role. **Tasks** lists work with status, age and a short note. Tap a task to open its actual chat, then press Back to return.
- Expand **Team update → Show reports** to compare the workers' findings. Use **Open the task's chat** for the full result and [tool output](/docs/using-the-app/chat-controls/#check-the-work-behind-a-reply).
- **Needs approval** or **Asks a question** means the task is waiting for a decision. Inspect its chat before answering. If a step is **Blocked**, provide the missing input or narrow the task.
- When **Mission complete** appears, compare the result with **Done when**. For the example, find the quoted line in the real README and read the proposed replacement.

Multiple Jarvis chats can run at once. Each receives reports about its own tasks. To redirect one, return to the original Jarvis conversation and name the task, for example “Ask the README reviewer to explain why a first-time user might miss that step. Use the same chat.”

## Choose what runs automatically

Once there is a mission, tap **Autopilot** on the strip to allow prompts to continue an unfinished mission when the manager has stopped and nothing is running. The label changes to **Autopilot on**. This can consume additional model turns. Leave it off when you want to review each stage.

Open **Settings → Jarvis → Tasks & announcements → Command center**.

- **Autopilot gives up after** limits consecutive reminders without progress. The initial value is four. If **Autopilot paused** appears, read the blocked step, fix its cause and choose **Resume** on the board.
- **Collect news before sending it** groups updates so the agent can consider them together. Choose **At once** for immediate updates or a short delay for several workers.
- **When Jarvis sleeps or polls while waiting for its tasks** controls what happens if a manager keeps waiting inside a turn. **Stop it, hand it the news** can end a waiting turn to deliver updates. **Only remind it** waits until the next message. **Leave it** lets the turn finish on its own.
- **Read replies out loud in new Jarvis chats** sets the initial behavior. When the voice feature is enabled, a typed Jarvis chat has its own **Voice on** or **Voice off** switch.

## Review permissions before delegating

Open **Settings → Jarvis → Approvals → Approval policy**. These choices affect requests Jarvis receives. An agent's own policy can already allow some operations. Jarvis's own control tools can proceed without a separate confirmation. For sensitive work, inspect the underlying [agent permissions](/docs/using-the-app/chat-controls/) and use a project with only the files needed for the job.

| Policy | Effect on eligible requests |
| --- | --- |
| **Ask me each time** | Requests a decision. Start here. |
| **Auto: read-only** | Allows reads and searches automatically. Other requests need review. |
| **Auto: except risky** | Allows requests the app judges lower risk. Its classification can miss consequences. |
| **Auto: everything** | Can allow edits, commands and deletions without asking. Avoid this for important files, accounts or untrusted inputs. |

A voice approval requires the screen on and the device unlocked. Listen for the action, destination and scope. For a flagged operation, Jarvis asks for a specific confirmation. Say no or open the task if anything is unclear. An unclear voice answer can be rejected. A request waiting while locked can return after unlocking.

In an ordinary chat currently on the screen, Jarvis handles requests by voice only when **Hands-free mode** is on. In a typed Jarvis chat, review the panel for tool requests beyond Jarvis's own controls. Delegated tasks can also send decisions back to their parent. Open the task chat for direct review.

![Start with Ask me each time. App settings access is separate from the task approval policy.](/screens/b11-jarvis-approvals.webp "frame")

## Control what Jarvis reports

Under **Settings → Jarvis → Tasks & announcements → Task results**, set **When a task finishes, fails or gets stuck**. **Just tell me** gives a brief announcement without an extra model turn. **Jarvis decides** sends the result to the model so it can summarize it and decide what to do next.

Choose **Approvals inside tasks → Use my approval rules** to follow your approval policy. With model-based task reporting, **Jarvis decides** can also decide eligible requests based on the goal. Keep the first option for work you want to review personally.

**Report a task with no progress after** sets the delay before a stalled-task warning. It starts at ten minutes. **No progress** means it needs inspection. The watcher can still receive a result.

Under **Announcements**, enable **Say when any other chat finishes** for ordinary chats. **Not for the chat I'm looking at** avoids duplicate announcements. Keep **Also read the start of the reply** off around other people if replies may be private. **Warn when the 5-hour usage is almost gone** can warn once per Claude Code window with about 15% left.

![Open Task results, Announcements or Command center to adjust one part of the workflow.](/screens/b11-tasks-page.webp "phone")

## Stop work without losing track of it

1. Open the board in the Jarvis conversation that owns the mission. Turn off **Autopilot** and tap **Pause** to pause the mission.
2. Check every active task. Use its **Stop** button to interrupt that particular worker. For a voice task, you can also hold the orb, find **Tasks** and tap **Stop** beside the relevant entry.
3. A running reply has its own Stop control. **Stop all** in the orb panel stops speech and listening, clears queued voice sentences and interrupts the current Jarvis voice conversation. Delegated work requires a separate check.
4. Reopen any task that still says **Running**. Check ongoing commands and recent file changes. Stopping cannot undo completed actions.
5. Use **Dismiss** or **Clear finished** to tidy completed task entries. **Clear mission** removes the board's goal and steps. Neither is a way to stop an active worker.

## When progress stalls

- **No tasks appear.** Verify you are in the correct Jarvis chat. Check the Jarvis MCP connection for its selected agent and start a fresh chat if the tool was added mid-session.
- **A cloud task stays at Starting.** Open its actual conversation and let the cloud agent wake up. Check for approvals before repeating your request. An existing watcher can still receive the reply.
- **A task failed.** Open its report and the worker's last tool output. Fix that worker's sign-in, connection, project or access first. Then ask for a follow-up to the named task. [Chat troubleshooting](/docs/using-the-app/chat-troubleshooting/) lists the agent-specific paths.
- **No spoken update.** Check the individual chat's voice switch, **Voice output → Quiet mode**, the announcement filter and [audio settings](/docs/power-features/jarvis-voice/). Inspect the written result before starting another task.
