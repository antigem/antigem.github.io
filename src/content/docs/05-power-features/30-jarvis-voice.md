---
title: "Wake and talk to Jarvis"
sidebar: "Jarvis voice & listening"
description: "Set up send phrases, earbuds, follow-up listening and speech output. Fix accidental sends, repeated beeps or a missing orb."
updated: 3.0.0-beta.11
---

Complete [Jarvis setup](/docs/power-features/jarvis/) first. Enable **Settings → Jarvis → Floating button & voice** and allow the microphone in **Setup for this agent**. Start with a tap and manual sending. Add hands-free listening once you know which controls do what.

## Try a conversation

1. Tap the **orb** on the edge of AntiGem. Wait for **Listening…** and say “Which chat is open?”
2. Check the transcript. Tap **Send**, tap the listening orb again or use the notification's **Send** action when available. **Cancel** discards the current recording.
3. While the answer plays, choose **Reply** to speak again or **Stop** to silence it. When Jarvis is still thinking, **Stop** interrupts that work.
4. Long-press the orb for the panel. **Type to Jarvis…** sends text into the voice session, **Open chat** opens its conversation and **New Jarvis chat** starts a separate typed one. Swipe the bottom row if an action is out of view.

The tune icon opens **Quick settings**. Use **Quick row in the panel** to choose which shortcuts are visible. **All Jarvis settings** opens the full preferences. A listening change can apply the next time the microphone opens.

## Wake Jarvis without opening the app

Open **Settings → Jarvis → Wake Jarvis**.

- **Button / tile / headset** leaves wake-phrase listening off. Edit Android Quick Settings, add the **Jarvis** tile and tap it when needed. You can also use **Add to home screen** or long-press the AntiGem launcher icon and choose **Jarvis** when available.
- **Hands-free mode** keeps a microphone service running for wake phrases and headset controls, including with the screen off. Check its notification for **Talk**, **Send** and **Stop**. It can use more battery. Turn it off when you no longer want background listening.
- **Headset button** with hands-free enabled lets you press once to talk or send. Double-tap to wake an idle Jarvis or stop an active one. Some earbuds send **Next** on a double-tap. If a media app handles the button, pause or close that app and try again.

### Set a wake phrase

Choose **Trigger → Wake phrase too** and enable **Hands-free mode**. Under **Wake phrases**, tap **Edit** to add a distinctive phrase, then **Add → Done**. The initial phrase is “hey jarvis.” Removing the last phrase restores that default. To stop wake-phrase listening, return **Trigger** to **Button / tile / headset**.

Under **Wake phrase matching**, choose **Whole phrase** to reduce accidental activation. **The name alone** can activate on a shorter mention. Try saying the full phrase and a question in a quiet room. Check the transcript before enabling automatic sending.

![Check Trigger and Hands-free mode before trying a headset button.](/screens/b11-wake-page.webp "frame")

## Decide when speech is sent

Go to **Settings → Jarvis → Listening & sending → When to send**.

### Send or cancel with a phrase

1. Turn on **Send with a phrase**. Tap **Send phrases → Edit** and add “Jarvis send it now” or your own phrase. Tap **Add** and **Done**.
2. Turn on **Cancel with a phrase**. Add a different ending, such as “Jarvis discard that,” under **Cancel phrases**.
3. Tap the orb and say an ordinary question followed by your send phrase. It must come at the end. The ending itself is left out of the message.
4. Start a second harmless question and use the cancel phrase. Check that no message was submitted.

The lists start empty. Suggested phrases are available in the editor. Tap a phrase's **×** to remove it. Short everyday phrases can require a pause followed by the phrase on its own. Pick longer, distinct phrases if part of a normal sentence keeps matching.

### Send after a pause

Enable **Send automatically when I pause**. Under **Pause detection**, **Smart pause** allows extra time for an unfinished thought, while **Fixed pause** uses the chosen delay. Set **Pause before sending** between 0.6 and 4 seconds. Tap **Wait** during the countdown to keep speaking, then send manually.

**Answers to Jarvis' questions → Send on pause** can send an answer automatically even when your regular requests use manual sending. Choose **Like everything else** to follow the same rule for both.

### Follow-up listening

Under **Listening & sending → Follow-up**, set **After Jarvis speaks, listen for your reply** to **When it expects an answer**, **Always** or **Never**. **Never** stops ordinary automatic follow-ups. An immediate question requiring your response can still open the microphone.

- **Wait for a reply** controls how long to listen if you say nothing, from 2 to 30 seconds.
- **Longest single message** limits one recording, from 15 seconds to 5 minutes.
- **Talking to other people nearby → Smart** tries to ignore side conversations. **Strict** expects Jarvis's name or an answer to its question. **Off** treats what it hears as intended for Jarvis. For privacy, turn off listening before a private conversation.
- **Tones when the microphone opens and closes** controls Jarvis's own tones. Android's speech service can still make its own sound.

### Interruptions and shortcuts

In **Listening & sending → Interruptions**, choose **Wait for it** to hold an instruction until the current operation finishes. **Always interrupt** can stop ongoing work. **My interrupt phrases** only interrupts when your message starts with a phrase you configured under **Voice shortcuts → Interrupt Jarvis' work**.

**Voice shortcuts** start empty. Edit the command you want and add a phrase. Say it on its own for immediate actions such as **Repeat the last answer**, **Speak slower**, **Speak faster**, **Quiet mode on**, **Quiet mode off**, **End the conversation**, **Start a new session** or **Stop everything**. Check active task chats separately after stopping a Jarvis conversation.

## Change the language and voice

**Listening & sending → Recognition** controls what you say. Choose **Same as agent**, **Claude**, **Antigravity** or **This device** where available. Enter a supported language under **Language**, such as `en`, `hi` or `es`. **This device** uses Android's recognizer. If an agent's dictation fails, Jarvis can switch to the device for the rest of the session.

**Voice output** controls what you hear. Turn off **Quiet mode** for speech. Open **Engine → Voice engine** and start with **This device**. Select a language and voice and use **Test voice** with a non-private sample. Online engines send text to the chosen service and may cost credits. See the [voice service fields](/docs/using-the-app/voice-and-audio/#set-up-the-reading-voice) for custom services. Jarvis saves its own profile separately from Read aloud.

Under **Voice output → Delivery**, adjust **Speed**, **Pitch** or **Speak progress updates**. Some online engines limit speed or use pitch only for the fallback device voice.

:::gallery
![Adjust recognition and follow-up under Listening & sending.](/screens/b11-listen-page.webp "frame")

![Quiet mode can mute replies. Test voice checks playback separately from recognition.](/screens/b11-voice-page.webp "frame")
:::

## Move the orb or change its appearance

Open **Settings → Jarvis → Screen & appearance**.

- **During a conversation** controls **Keep the screen on**, **Conversation view**, **Orb while idle**, vibration, status and transcript. Choose **Floating card** or **Full screen**. Drag the orb to either edge. **Hidden** shows the orb only during activity. Use the tile, headset or wake phrase to start.
- **Outside the app → Float over other apps** needs Android's display-over-other-apps permission. Tap **Allow** when shown. Drag the outside orb onto **×** to hide it until you talk to Jarvis inside AntiGem again. It also hides during an Antigravity voice call.
- **Custom avatar** accepts an **Idle** image as a fallback plus **Listening**, **Thinking**, **Speaking**, **Needs you** and **Banner**. For **Import a folder**, name the picture files `idle`, `listening`, `thinking`, `speaking`, `attention` and `banner` with their normal file extensions. Tap a picture to **Adjust**, drag, pinch or use **Picture zoom**, then **Save**. Use **Picture size in the orb** to scale it. Turning the custom avatar off keeps the pictures.

![Screen & appearance has a preview. The live orb can appear separately when enabled.](/screens/b11-jarvis-screen.webp "frame")

## Fix listening and playback

- **The microphone keeps beeping.** Choose the button trigger and set follow-up listening to **Never**. If beeps remain, check Android's speech service. Some services sound a tone every time recognition restarts.
- **The orb is missing.** Check **Floating button & voice**, **Orb while idle** and the outside-app permission. End an active call and try the tile inside AntiGem.
- **Jarvis doesn't hear the wake phrase.** Check microphone access, speech-service language and the hands-free notification. Turn hands-free off, then on to retry. Check [background restrictions](/docs/using-the-app/background-and-notifications/) if it fails only with the display off.
- **I see text but hear no answer.** Check **Quiet mode**, media volume, connected headphones and **Test voice**. A typed Jarvis chat has its own **Voice on** or **Voice off** switch. An online service failure can fall back to the device voice.
- **Jarvis asked for an approval while the screen was off.** Unlock your phone and inspect the original request. See [Jarvis tasks and approvals](/docs/power-features/jarvis-tasks/).
