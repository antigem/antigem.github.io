---
title: "Read a PDF and ask about one part"
sidebar: "PDF reader"
description: "Find a page, change the reading layout, search on Android 15 or later and send a crop to an image-capable model."
updated: 3.0.0-beta.11
aliases: ["pdf", "pdf search", "ask about page", "select area"]
---

Tap a PDF attachment in chat, or open [Files](/docs/using-the-app/files-and-notes/) and choose **View in AntiGem** on a PDF. If you have a long report and need help with a single chart, open it from Files first. You can send just the chart as an image.

:::gallery
![Choose View in AntiGem to use the integrated reader.](/screens/b11-pdf-open.webp "phone")

![The page counter, crop and question controls sit below the document.](/screens/b11-pdf-read.webp "frame")
:::

## Jump to a page

1. Tap the page counter at the bottom, such as **3 / 48**.
2. Type the page number or move the slider. Use **Previous** or **Next** to adjust it.
3. Tap **Go**. Pinch to zoom and drag to pan. Tap **Fit page** to return to normal size.
4. Tap **Close PDF** to leave. AntiGem remembers your page on this device when you reopen the same document.

The reader counts physical pages from the beginning of the PDF. A printed page number can differ when a report has a cover or introductory pages.

### Change the page layout or color

Tap the sliders at the top for **Reading mode**. Choose **Continuous vertical** to scroll through page breaks or **Single page** to swipe left and right. Under **Page color**, try **Sepia** or **Night**, or choose **Original** for the document's own colors. Tap **Done**. Future PDFs on this device use these preferences too.

If you cannot swipe to the next page, cancel an active selection and tap **Fit page** first. While zoomed in, dragging moves around the current page.

## Search for text

On **Android 15 or later**, tap **Find text** at the top, enter a word or short phrase and tap **Find next**. The reader shows how many matches it found on that page and highlights them. Tap **Find next** again to move to another matching page. Search wraps around after the last page. Choose **Cancel** to stop a long search.

If you see **No matches**, try a shorter word. A scanned image may have no searchable text. Use **Go to page** and share a region instead. If you're selecting an area, exit selection before looking for the search button.

:::gallery
![Change the layout or page color from Reading mode.](/screens/b11-pdf-modes.webp "frame")

![On Android 15 and later use Find next to highlight a match.](/screens/b11-pdf-find.webp "frame")
:::

## Ask about a page, visible area or selection

Choose a page and use one of the three actions at the bottom.

| You want to share | What to do |
| --- | --- |
| One whole page | If zoomed, tap **Fit page**. Tap **Ask about page**. |
| The part currently in view | Pinch to zoom. Pan to frame the detail and tap **Ask about visible area**. |
| A precise rectangle | Tap the crop icon, **Select area**. Drag across one page to enclose the detail. Drag again to adjust it, then tap **Ask about selection**. |

AntiGem prepares a **PNG image** of that area. The reader's color mode and search highlights stay out of the image. Anything printed on the selected part of the original page can be visible.

1. Choose **Add to chat** in the sharing screen. Inspect the picture at full size.
2. Pick a conversation or start a new one. Check the destination before choosing it, since [sharing files](/docs/using-the-app/attachments/) can copy them to the selected host immediately.
3. Choose a model that reads images. Add a question such as “Explain the two axes and compare the highest and lowest values. Tell me if any label is illegible.”
4. Send and compare the answer with the original. If the result misses a label or unit, send a wider crop including the legend or header.

A crop gives the agent that picture. Include the surrounding paragraph or another page separately if the question depends on it.

:::gallery
![Drag across the relevant area, then check the blue selection.](/screens/b11-pdf-selection.webp "frame")

![The preview contains only the chosen area. Select Add to chat to choose its destination.](/screens/b11-pdf-ask.webp "frame")
:::

## Fix a PDF that won't open or share

- **Cannot preview this PDF** can appear for protected or unsupported documents and files larger than 256 MB. Choose **Open externally** and use a compatible reader.
- **Could not save page** can mean there isn't enough space to create the temporary picture. Check storage, reopen the document and try a smaller area.
- **Finish the pending share first** means another item is waiting in AntiGem. Complete or cancel that share, then try the PDF selection again.
- If an **Ask** button is unavailable, finish the search, wait for the previous export to finish or draw a selection on a single page. To abandon a crop, use **Cancel** or Back.
