---
title: "Choose a pet and follow a waiting chat"
sidebar: "Pets"
description: "Pick Gemmy or another companion, import a pack, set up an outside shortcut and tune animation and battery use."
updated: 3.0.0-beta.11
aliases: ["pets", "gemmy"]
---

Open **Settings → Appearance → Pets** and enable **Show pet**. The companion can react when an agent is thinking, when work finishes or when a chat needs your answer. The chat itself has the full result and any pending [approval](/docs/using-the-app/chat-controls/).

## Choose your companion

1. Open **My pets**. Tap a pet's picture or name to open **Customize pet**. Tap **Use** beside a name to select it directly.
2. Under **Try action**, tap **Hi**, **Think**, **Done**, **Dance**, **Nap** or another available reaction. Tap again to replay it. These previews let you see the animation without starting an agent task.
3. Select **Use** with the pet's name if it isn't active yet. Return to **Pets**. The selected name appears above **Show pet** and **Customize** reopens that pet's controls.
4. In the main app, drag or gently fling the pet out of the way. Tap or double-tap to interact. Hold it for **Dance**, its own trick, **Treat**, **Nap**, **Settings** or **Hide**.

The built-in choices include **Gemmy** the gem, **Kitsu** the fox, **Frost** the polar bear, **Beep** the robot, **Mochi** the cat, **Cinder** the dragon, **Mist** the ghost and **Lotl** the axolotl.

### Change a name or look

In **Customize**, enter a **Name** or clear it to restore the original name. Try a color choice and any features available for that pet, such as the fox's tails, the bear's little axe or the cat's bell. **Reset its look and name** returns that pet's appearance to its original choices.

### Make the pet less distracting

Open **Behavior**. These controls affect the way pets behave across the app.

- **Size & visibility** adjusts **Size** and **Opacity**. Turn on **Hide while typing** to clear space for the keyboard.
- **Activity** controls **Tricks on its own**, **Wander around**, sleep timing and **React to the agent**. Turn off wandering if you want the pet to stay where you placed it.
- **Speech & feedback** controls **Speech bubbles**, **Bubble time**, visual **Effects** and **Vibrate on touch**.

Use **Restore pet defaults** only if you want to reset behavior, visibility, outside-app and power settings across pets. The chosen companion, names, looks and installed packs stay.

:::gallery
![Customize the selected pet or open My pets.](/screens/b11-pets.webp "frame")

![Use selects another pet. The checkmark identifies the current companion.](/screens/b11-pets-mine.webp "frame")

![Preview a reaction with Try action before editing the name or colors.](/screens/b11-pets-custom.webp "frame")
:::

## Open a chat while using another app

1. Enable **Show pet**, then open **Outside the app → Show over other apps**.
2. Tap **Allow** if shown. Choose AntiGem in Android's permission screen and allow display over other apps.
3. Set **When** to **Always** or **While an agent works**. The second option removes the pet a few seconds after work ends.
4. Set **Double-tap** to **Floating window** or **Open in AntiGem**. When another chat needs your answer, double-tap the pet. The shortcut prioritizes a waiting conversation, then one still working.
5. Hold the pet to inspect available chat actions. **Open chat** returns to AntiGem, **Float** opens a [floating chat](/docs/using-the-app/floating-chat-and-gemmy/) and **Talk** starts [Jarvis](/docs/power-features/jarvis/) when configured.

Choose **Nothing (spin)** if you prefer a double-tap animation or **Talk to Jarvis** for voice. Talking requires the Jarvis voice feature and microphone permission. To keep the pet in AntiGem, disable **Show over other apps**.

## Get a picture pet from the store

Open **Pets → Pet Store**. The **All** list contains entries from the selected sources. Tap an entry to review its author, version, license, file size and animation coverage where available. Choose **Get**, wait for installation and tap **Use**. Installed pets stay on this device and can work offline.

- **Installed** lists available packs. **Updates** lists newer versions found in the catalogs. Tap **Refresh** to check again. Select a pack and **Update** when ready.
- **Replace** means the incoming pack conflicts with an installed pack's ID. Export the existing pack first if you want to keep it.
- **Manage sources → + Add source** accepts a GitHub pet repository with a compatible `index.json` or a direct link to that index. Add only trusted sources. Removing a source removes its catalog from the list and leaves installed pets on the device.
- For the community pack format, open **Manage sources → Make your own pet → Open on GitHub**.

### Import a ZIP someone sent you

1. Open **Pets → Add a pet → Import a pack** and select a supported pet ZIP with its manifest and pictures. Use the original archive rather than a screenshot of the pet.
2. Review the name, author, notes, animation count and any replacement warning. Tap **Import a pack** or confirm **Replace** only when intended.
3. When the pet is ready, tap **Use** with its name. Otherwise find it under **My pets → Picture pets** later.

If import fails, select a file smaller than 64 MB, confirm it's readable and check free storage. If the pack changed during review, select it again and check the replacement notice. An invalid manifest or missing pictures requires a corrected ZIP from its author.

### Make one with AI

First enable **Pets** under the chosen coding agent's **MCP servers**. Open **Pets → Add a pet → Make one with AI**. In **Your pet**, describe an original companion, such as “A tiny orange field mouse in a green scarf, pixel art, listening with one ear up.” Choose **Agent** and review the preview.

**Start chat** opens a draft. Check it before sending. **Copy prompt** lets you reuse it in another configured chat. Ask the agent to show the idle, working and waiting reactions before you choose the finished pack in **My pets**. If the tool is missing, check that agent's [MCP connection](/docs/tools-and-extensions/built-in-mcp-servers/) and open a fresh chat.

### Customize, export or delete a picture pet

Open the installed picture pet in **My pets**.

- Under **Look**, adjust **Hue**, **Saturation**, **Brightness**, **Speed**, **Size** or **Face the other way**. **Reset colour** clears manual color changes.
- Under **State animations**, pick which animation plays during each state. **Borrowed** means the pack lacks a dedicated animation for that state. Choose another provided animation or keep the fallback. Use **What it does while agents work** to preview the result.
- Review **Where it comes from** and **Notes** when available. Tap **Export** to save a ZIP in a writable folder. **Delete** removes that pack from this phone but leaves exported files alone.

![Choose a pack, an AI-assisted creation or the Pet Store.](/screens/b11-pets-add.webp "phone")

## Save power or find a missing pet

In **Pets → Power**, try **Saver** or **Balanced** first. **Lively** stays animated longer. **Always on** keeps drawing the pet and can increase battery drain. For custom timing, use **Goes still after**, **Frame rate while floating** and **Frame rate while moving**.

For **Picture pets while an agent works**, choose **Full** for continuous movement, **Calm** for short bursts or **Still** for one frame per state. Android Battery Saver, disabled animations or a hot device can temporarily force still pictures.

If you used **Hide**, return to **Pets → Show now** when offered or reopen AntiGem. Check **Show pet**, **Hide while typing** and **Outside the app → When**. If the selected pack is missing, choose another in **My pets**. If one catalog won't load, your other installed pets remain available.

:::gallery
![Check Hide while typing and Opacity if the pet disappears.](/screens/b11-pets-behavior.webp "frame")

![The power preset changes how often the pet moves and when it goes still.](/screens/b11-pets-power.webp "phone")
:::
