---
title: "Check a connection and read the results"
sidebar: "Connection checks"
description: "Use the visible Troubleshoot screen to identify the first failure and decide whether a restart is useful."
updated: 3.0.0-beta.11
---

Open **Settings → About & help → Troubleshoot**. Checks start when this page opens. Keep the page in the foreground. Tap **Cancel** to stop checking or **Run again** after fixing the cause.

![Run again repeats the checks. Review the report privately before sharing.](/screens/b11-troubleshoot.webp "frame")

1. Read the first warning. Expand a section to compare the expected host and the actual result.
2. For local setup errors, confirm the Linux environment is installed. For a PC or server, confirm that machine is awake and reachable.
3. If a bridge restart is offered, first save open files and wait for jobs to finish. A restart can interrupt work. Check again after it comes back.
4. If only one agent fails, follow its installation and account checks. A healthy bridge can coexist with an invalid API key. Use [provider errors](../02-agents/10-provider-errors.md).
5. Open **Logs** to read the most recent failure. Review the report before **Share**. Remove private details even if automatic masking has run.

[Debug a stalled turn](../08-help/02-debugging.md) · [What to include when asking for help](../08-help/04-get-help.md)
