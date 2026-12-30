---
title: "Draw formulas, graphs and diagrams in chat"
sidebar: "Math & diagrams"
description: "Preview each format, install the optional offline drawing tools and request diagrams that work on your phone."
updated: 3.0.0-beta.11
aliases: ["mermaid", "diagrams", "math", "chemistry"]
---

Open **Settings → Chat & navigation → Math & diagrams**. You can try an example here before asking an agent. This is useful if you want to tell whether a drawing problem comes from the app settings or from the answer.

## Start with a simple diagram

1. Tap **Preview format** and choose **Function plots**. The preview shows the source when that format is off. Choosing the example leaves the switch unchanged.
2. Scroll to **Offline bundle → Download bundle**. This download is about 9.3 MiB. AntiGem checks the download and unpacks the drawing libraries into private storage on this device. Wait for **Installed**.
3. Go back and turn on **Function plots** under **Requires the offline bundle**. Look for the small parabola in the preview.
4. Open **Syntax & examples** and choose **Format → Function plots**. This uses the same drawing code as a reply. You can select and copy the example.
5. Start a fresh chat and ask “Use a functionplot block to draw y = x² and y = 2x on the same axes. Describe where they meet.” Check the curve, straight line and explanation together.

**Ordinary math** can use `$x^2$` in a sentence or `$$y=x^2$$` on its own line. The **Chemical equations** switch works without downloading the bundle. Other optional drawing features start off. The bundle makes their rendering available offline. Your chosen agent may still need internet access to generate the answer.

![Preview a format first. The page identifies the formats that need a download.](/screens/b11-math-diagrams.webp "frame")

## Choose the right format

| Switch | What to ask the agent for |
| --- | --- |
| **Chemical equations** | “Show the balanced water equation using `\ce{2H2 + O2 -> 2H2O}` inside math.” |
| **Molecule structures** | “Use a `smiles` block to draw cyclohexane, `C1CCCCC1`, with a caption.” |
| **Function plots** | “Use a `functionplot` block to compare a curve and its derivative.” |
| **Interactive geometry** | “Make a `jsxgraph` triangle with draggable corners and label its angles.” |
| **Physics simulations** | “Use a `matter` block for a ball falling onto a floor. Let me drag it.” |
| **TikZ, circuits & figures** | “Draw a labeled rectangle with a diagonal in a `tikz` block.” This also supports circuit and textbook-style figures. |
| **Offline Mermaid** | “Create a `mermaid` flowchart that goes from draft to review to publish.” Turn this on to use the bundled copy without fetching the library over the internet. |

A block is a section of the reply labeled with a format name. For example, this is the complete text to request for a simple plot. The word after the opening backticks tells AntiGem which drawing tool to use.

````text
```functionplot
{"data":[{"fn":"x^2"},{"fn":"2*x"}]}
```
````

## Use the drawing in a reply

Switch between **Diagram** and **Code** to inspect what the agent supplied. Use **Copy** to keep the source and **Fullscreen** for a larger view. Drag a movable point in an interactive geometry drawing. For a physics simulation, tap **Restart** to return to its initial state. A Mermaid diagram also offers zoom and **Reset Zoom**.

![Compare Diagram and Code to check which files a Mermaid flowchart connects.](/screens/b11-diagram-result.webp "phone")

## Tell agents which formats are available

Open **Math & diagrams → Agent instructions**. Turn on **Tell agents about these blocks**. With at least one format active, tap **Show exactly what is sent** to inspect the short format and version list. Supported chats receive it with their initial context. Start a new conversation after setup or name the format directly in an existing request. Jarvis doesn't receive this extra list.

## Fix a missing or slow drawing

- **I see code.** Match the label on the block to the table above. Confirm the bundle shows **Installed** if required and that the matching format is enabled. Open **Syntax & examples**. If that works, ask the agent to rewrite its block using the example's syntax.
- **A Mermaid diagram works only online.** Download the bundle and turn on **Offline Mermaid**. The usual online version can fail if the library cannot load.
- **The download failed.** Check free space and your connection to GitHub. Reopen **Offline bundle** and tap **Try again**. If AntiGem rejects a damaged download, let it download the official copy again.
- **TikZ is waiting or failed.** The phone compiles one TeX figure at a time. Allow the first one to finish. For **Couldn't compile this TikZ picture**, read the message, tap **Retry** or ask for a simpler drawing using packages shown in **Syntax & examples**.
- **Scrolling is slow.** Switch off formats you rarely use. Under **Offline bundle**, **Clear TikZ cache** frees saved drawings. They'll compile again when viewed. **Remove** deletes the bundle and compiled drawings. Download it again to restore those drawing libraries.

For an interactive checklist, form or multi-file site, use an [interactive web reply](/docs/using-the-app/rich-replies/#try-an-interactive-web-app-in-chat).
