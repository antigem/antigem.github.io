---
title: Chat offline with an on-device model
sidebar: On-device models
description: Download the runtime and a model, choose CPU or GPU, control memory usage and fix failed downloads or slow replies.
updated: 3.0.0-beta.11
aliases: ["offline model", "local model", "on device", "download model"]
---

**On-device** generates answers on your phone. After the initial downloads you can ask questions offline. Try rewriting a paragraph, summarizing a note or describing an image on a model that supports pictures.

This agent has no shell, MCP tools, live account access or project explorer. Give it the text you want it to use. For a coding agent connected to a model on another computer, see [Use local models on a PC](/docs/guides/local-models-on-your-pc/).

## What you need

- The server running in **AntiGem's own Termux environment on this phone**. Check **Settings → Connections → Where agents run**. A connected PC, a remote server and Ubuntu chroot are separate execution environments.
- Internet for downloads, enough free storage for the files and enough RAM to run the model. RAM is working memory. Free disk space alone cannot make a large model fit.
- **On-device** enabled under **Settings → Agents → Manage agents**. Finish other work before applying a restart.

![Open On-device settings when the runtime is missing.](/screens/b11-local-start.webp "phone")

## Download the engine and one model

1. Open **Settings → Agents → On-device → Runtime**. The runtime is the small program that reads a model file and generates answers.
2. Tap **Download runtime** and wait for **Installed** with a file size. If there is a processor warning, check that the active runtime is local Termux before trying another download.
3. Under **Engine**, start with **GPU** if available. The app can fall back to **CPU**. If graphics support is unreliable, select **CPU** yourself.
4. Open **On-device → Models**. Read the download size, RAM guidance, input types and any **token needed** label. Start with one model that fits.
5. Tap **Get** and let the download finish. The model then offers **Load model**. Tap it to load ahead of time or wait for the first chat message.
6. Start a new **On-device** chat. Tap the model name and choose a downloaded model. Ask **“Shorten this sentence to five words. The community picnic will take place tomorrow afternoon.”** The first load can take up to a minute. **Stop** cancels loading.

When the answer arrives, try another short prompt in the same chat. Only one on-device chat can generate at a time. The loaded model releases its memory after ten idle minutes, so a later message may need to load it again.

:::gallery
![Get the runtime first. Choose CPU if GPU loading fails.](/screens/b11-local-runtime.webp "frame")

![Check the listed storage and RAM requirement separately.](/screens/b11-local-models.webp "frame")
:::

## Pick a model that fits

These are approximate file sizes and RAM recommendations in the beta.11 catalog. Check the actual row before downloading. Other apps and a large context window can increase memory pressure.

| Model | Download | Listed RAM | Inputs and options |
| --- | --- | --- | --- |
| Qwen2.5 1.5B Instruct | 1.6 GB | 6 GB | Text, 4K context |
| Gemma 4 E2B | 2.6 GB | 8 GB | Text, images and optional thinking |
| Gemma 4 E4B | 3.7 GB | 12 GB | Text, images and optional thinking |
| Gemma 3n E2B | 3.7 GB | 8 GB | Text and images, gated download |
| Gemma 3n E4B | 4.9 GB | 12 GB | Text and images, gated download |

Audio attachments are unsupported here. Dictation can turn speech into a text draft. Your Android speech service may have its own network requirements.

:::gallery
![The Installed marker confirms the runtime is ready. You still need a model.](/screens/b11-local-active.webp "frame")

![Compare the download size with the listed RAM before using Get.](/screens/b11-local-catalog.webp "frame")
:::

### A model says token needed

1. Open the model's page on Hugging Face. Use your account to request access and accept its license if required.
2. Once that account has access, create a read token for the download.
3. In **On-device → Models → Hugging Face token**, paste the token and tap **Save**. Check for **Set**.
4. Return to the model and tap **Get** again. If access is denied, check that the token belongs to the account that accepted the license. Keep the token out of chat and screenshots.
5. To remove the stored token, use **Remove** in its section and confirm. To revoke it at the source, use your Hugging Face account.

### Add a model by link

Under **Models → Add a model by link**, paste a trusted HTTPS link pointing to a `.litertlm` file, enter an optional name and tap **Add**. Find its new row and tap **Get**. Adding a link only adds the entry. A repository home page or a different model format will not work.

![Enter a token only when a gated model requires one. The model link form is separate.](/screens/b11-local-links.webp "phone")

## Change reply style and memory usage

Open the sliders in chat and choose **Chat settings**, or use **Settings → Agents → On-device → Chat defaults**. For a model's context size, tap the token count beside **Context** in the model list. A larger context remembers more but takes more memory.

| Setting | When to change it |
| --- | --- |
| System prompt | Give a standing instruction such as “Use three short bullet points.” Tap **Save**. Use **Reset to default** to restore the original. |
| Reply length | Choose a shorter maximum for slower hardware or concise answers. |
| Thinking | Try it for a harder question on a supported model. It takes time and uses context. |
| Auto-compact | Let the model summarize earlier messages when the chat reaches **Compact at**. If off, compact manually before the context fills. |
| Temperature | Lower it for less variation between replies. Higher values can produce more varied wording and more mistakes. |
| Top-K and Top-P | Limit the set of words the model considers next. Start with the defaults, change one control at a time and compare the same prompt. |

For word choice in chat, expand **Advanced**. A sampling change makes the model read the conversation again on the next message. **Reset all to the model's defaults** restores the sampling choices.

To free context, tap **Context → Compact now**, review the warning and confirm **Compact**. Earlier messages remain on screen, but future answers use their summary. Preserve any important wording first. You cannot undo this summary.

![On-device chat has its own instructions, answer length and compact settings.](/screens/b11-local-defaults.webp "frame")

![Adjust one sampling control at a time. Reset to the model's defaults if needed.](/screens/b11-local-tuning.webp "frame")

## Troubleshooting and freeing space

- **Runtime not downloaded or Get is unavailable** — install the runtime first. Return to **Models** after it reports its installed size.
- **Download stops** — read the error below the model, check free space and network access and retry **Get**. For a gated file also verify access.
- **Last load failed** — read the error under **Runtime → Engine**. Unload any active model, lower the context size, close memory-heavy apps and retry on CPU. If necessary, choose a smaller model.
- **Another on-device chat is still answering** — let that conversation finish or stop it in the original chat.
- **The chat no longer fits** — save key details and compact if possible. Otherwise start a new chat with the essential text.
- **The model can't see my image** — look for **Reads text and images** in the picker. Switch to a supported model or remove the picture.

**Unload** frees working memory and keeps the download. The bin beside a downloaded model deletes that model from storage. **Runtime → Remove** removes the engine and unloads the active model. You will need the runtime again for offline chat.
