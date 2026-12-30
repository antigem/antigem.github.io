# Android help center · 3.0.0-beta.11

The reader should be able to start at a symptom or a task, follow the labels on the phone, recognize success and recover safely. This edition documents the visible Android x86_64 build (182). The APK chooser still needs to explain which file a visitor should download. Omit hidden controls and features from other architectures.

## Phases

1. **Inventory the release.** Compare the published [beta guide](https://github.com/antigem/antigem/tree/standalone/app-guide/beta) with the matching Android source, English labels, Settings availability, first launch and actual screens. Account for selection, host, agent and permission gates. Keep public guide paths stable.
2. **Start from an empty device.** Record the release assets, permission choices, Linux setup, agent choice, first conversation and recovery. Document download, package, provider and connection errors separately. Use a disposable Android 15 emulator, synthetic content and a local API mock. Leave account identifiers, device codes and secrets out of media.
3. **Teach everyday work.** Give each agent a working path, model and tool choices, approvals, stopping and a recovery path. Cover sidebar and queues, sharing, Files, storage, editor, version control, Run, Terminal, Browser, voice and Teams. Explain what an action changes and where.
4. **Cover prerequisites and optional features.** Link the settings reference to task pages. Include conditional controls, device access, ordinary browser use versus agent automation, extensions, Mini App development, permissions, backup scopes and reconnects. Keep REA to setup and checking connectivity.
5. **Make pages usable on a phone.** Preserve Markdown as the source. Support deep links, article-only viewing, body and heading search, accessible navigation, copyable examples, responsive images and zoom. Limit startup downloads.
6. **Review and handoff.** Check internal links and images, stale labels, hidden features, privacy, build output, narrow and wide screens, keyboard search and article links. Record coverage and unresolved device-only checks. Do not ship credentials, local logs, draft instructions or screenshots of production accounts.

## Updating another release

Compare Settings paths, row names and conditions, then inspect the relevant screens at the new tag. A matching title alone does not establish that the path or consequence is unchanged. Retake changed states, update the linked troubleshooting route and check all incoming links before removing a page. Keep a visible distinction between guidance based on release source, a simulated provider response and an observed device result.

## Release inventory

The published beta guide lists 84 workflow headings and 1,180 search entries across 211 Settings paths. These are input counts for all variants. Never use the raw totals as a promise about a particular screen. Count groups separately from actions. Some actions require an existing conversation, project, installed runtime or a connected server.

| Reader's question | Where to check in the Android release |
| --- | --- |
| What should I download and which permission is needed? | Release assets, app build variants, onboarding steps and package setup |
| Where did my conversation go? | Drawer filters, advanced search, host and project selection, subagent and folder views |
| Why can't I see this control? | Settings availability, agent directory, agent-specific chat controls, search and runtime conditions |
| Can an agent read or change this? | Agent permissions, provider selection, Android permissions, tool grants, selected workspace and execution host |
| Where are my files? | Files tabs, incoming share choices, project picker, IDE, Run, terminal and backups |
| Why is the reply stuck? | Queue and approvals, Troubleshoot findings, agent process, credentials, provider response, network and background restrictions |
| Can I undo this? | Recycle bin, Git, checkpoints, separate backup formats, chat history and recovery limits |

Use the [release source](https://github.com/antigem/antigem/tree/v3.0.0-beta.11) for implementation details and the [published guide](https://github.com/antigem/antigem/tree/standalone/app-guide/beta) for user-facing terms. Reconcile disagreements against the actual screen. A simulator verifies the particular request path exercised and cannot establish third-party account eligibility.
