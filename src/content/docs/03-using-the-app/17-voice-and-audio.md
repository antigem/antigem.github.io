---
title: "Dictate a message, record audio or talk live"
sidebar: "Voice, calls & read aloud"
description: "Turn speech into editable text, keep a voice note, transcribe a file, listen to a reply or end a live call."
updated: 3.0.0-beta.11
aliases: ["audio", "voice notes", "read aloud", "dictation", "voice call"]
---

| What you want | Where to start |
| --- | --- |
| Type by speaking | **Live Dictation** in the message box |
| Keep the original audio | **+ → Voice notes → Record** |
| Get text from an existing recording | Play the file and tap **Transcribe** |
| Have a reply spoken to you | The play button beneath the reply, **Read aloud** |
| Have a two-way conversation | **Start voice call** in a connected Codex or non-cloud Antigravity chat |
| Wake an assistant or delegate tasks by voice | [Jarvis](/docs/power-features/jarvis/) |

On a narrow screen, tap **⋯** beside the model name to find the call or dictation action. In a small floating window, slide the controls sideways. The call and dictation buttons can appear in different places as you type.

## Dictate and review text before sending

1. Wait for the current reply to finish. Tap the waveform, **Live Dictation**, and grant microphone access when Android asks.
2. Wait for **Listening... Speak now**. Speak in short phrases and check the text in the message box.
3. Use **Pause** for a break and **Resume** to continue. **Stop Dictation** keeps the text for editing. The cancel icon restores the draft from before you started.
4. Correct names, paths and punctuation before tapping **Send**.

If dictation stops on its own, the text already shown stays in the draft. Check your phone's speech service and installed languages, internet connection and Android microphone permission. End a competing call or recording, then try again. The language for **AI replies** under Settings changes what agents write. Speech recognition has its own language support.

## Record a voice note

1. Tap **+ → Voice notes → Record**. Allow microphone access.
2. Look for the recording time and **Recording voice note** notification. The recording can continue after you leave AntiGem or lock the phone. Use **Pause** and **Resume** in Voice notes or the notification.
3. Tap **Save** to keep the note on the phone. **Discard** throws away the recording. Each note stops at 8 MB.
4. Return to **Voice notes**. Use **Play** to check the result, **Attach or save** to pick a chat or folder, or **Share** to use another app.

In an idle Antigravity chat with an empty message box, the mic can attach audio directly. **Stop & Attach** lets you add text before sending. **Send voice note** can send it at once. The same recorder keeps a copy in **Voice notes**. If you just want text, choose the waveform.

### Recover an interrupted note

Open **+ → Voice notes** and look for **Recovered audio · may be incomplete**. Play the recovered AAC file. Only the audio written before interruption can be recovered. Save a separate copy before discarding anything. Keep the original until any draft or [queued message](/docs/using-the-app/message-queue/) using it has been delivered.

### Record from outside the chat

Add **Quick actions** in Android Quick Settings. In **+ → Quick actions**, choose **Voice notes** under **Quick Settings tile opens**. A launcher shortcut is also available by searching Settings for **Pin Voice notes**. Opening the recorder leaves the microphone off until you tap **Record**.

![Review the recording limit and tap Record when ready.](/screens/b11-voice-notes.webp "phone")

## Play or transcribe an audio file

Tap a voice attachment or use **Files → Play in AntiGem** on an audio file. Tap the player title to expand it. Drag the player up or down to move it. Scrub to a time, use **−10 s** or **+10 s**, or tap the speed while playing. Swipe the action row sideways for more choices. The notification can pause or close playback outside the app. A paused player closes after five minutes.

For a local recording, choose **Ask AI** to write your question or **Transcribe** to prepare a request with timestamps. Pick **Add to chat**, review the file and prompt, then select a chat with a model or tool capable of reading audio. Transcription sends a request to that agent and can consume credits. If the recording is sensitive, check the host and provider first.

For a streamed file, open it through Files if these buttons are missing. If the agent rejects audio, use a supported transcription tool or dictate the relevant passage as text. If playback itself fails, try **Open externally** where offered.

## Listen to a reply

Tap **Read aloud** beside the time or actions beneath an answer. For only part of the text, hold a word, adjust the selection handles and choose **Play**. A player above the message box lets you pause, resume, change playback speed or stop. Tap its preview to open the full-screen reader.

In the reader, use previous and next to move between sentences or online audio blocks. **Auto-scroll** follows the spoken part. **Back to current** returns after you scroll away. **Collapse reader** returns to chat. Tap **Stop** to end playback.

### Set up the reading voice

Open **Settings → Chat & navigation → Read aloud**.

1. Choose **Voice engine → This device** for the Android text-to-speech service. Choose a **Language** and **Voice**. Set **Playback speed** and **Pitch** where supported.
2. Tap **Test voice**. If silent, check media volume, headphones and the installed Android text-to-speech engine or language data.
3. For online voices, choose **Google Cloud**, **OpenAI-compatible**, **Fish Audio**, **ElevenLabs** or **Custom voice API**. Enter the key in **API key**, select the speech model where offered, then use **Browse voices** or enter the provider's voice ID.
4. Test with a short, non-private **Sample text**. An online test can use credits. Online playback sends the reply or selection to the voice service in blocks. [Jarvis](/docs/power-features/jarvis/) has separate voice preferences.

For **OpenAI-compatible**, set the service's **Base URL**. For **Custom voice API**, use the full **Speech endpoint**, set **API key header** and choose **Add Bearer before the key** only if that service requires it. Use the service's JSON format under **JSON request body**. Include `"[[text]]"` as a quoted string and optional `"[[voice]]"` or `"[[model]]"` where required. Leave **Base64 audio field** empty for an audio file. For a JSON reply, enter the field path, such as `data.audio`. Keep keys out of the URL and body.

If playback fails after a host change, restore the old address or save a key for the new service. For a rejected request, check the key, voice ID, model, language code and credits. If the service returned data but you hear nothing, check the audio format and response field.

![Check the speech engine and language, then try Test voice.](/screens/b11-read-aloud.webp "frame")

## Start and end a voice call

1. Open a ready [Codex](/docs/agents/codex/) or connected, non-cloud [Antigravity](/docs/agents/antigravity/) conversation. Tap the headset, **Start voice call**. For the first Antigravity call, swipe through the voices and choose one.
2. Grant microphone access. Wait for **Listening…**, then speak. Calls use this chat, so review its project and permissions before asking the agent to act.
3. Use **Mute** or **Unmute**, switch **Captions**, and choose **Audio output** for the earpiece, speaker or connected headphones when available.
4. **Minimize** returns to chat with the call running. Tap the call pill or **Open voice call** to return. Choose **End call** when finished. Check the chat for any continuing work.

### Antigravity calls from Quick Settings

Under **Settings → Agents → Antigravity → Voice calls**, use **Add tile** or edit Android Quick Settings and add **Voice call**. This starts Antigravity in the last call chat or a new one the first time. During an active call, tapping the tile ends it. The **Floating call window** needs Android permission to display over other apps. Drag the panel down to minimize it and tap the small circle to reopen it.

### The call connects but I hear nothing

Check the output route and **Mute** state, then look at the captions. Words that stay italic can mean the service still hears speech. Move somewhere quiet or briefly mute to finish your turn. If **Reconnecting…** persists, check the active connection and [agent status](/docs/using-the-app/chat-troubleshooting/). For an Antigravity hub without voice support, check **Settings → Agents → Antigravity → CLI & updates**. A remote proxy also needs to pass the hub's voice WebSocket connection. Use dictation as a fallback if your account or agent lacks calls.
