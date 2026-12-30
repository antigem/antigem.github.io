---
title: "Appearance, fonts and pets"
sidebar: "Appearance"
description: "Change colors, wallpaper, glass effects, type and the companion that appears while you work."
updated: 3.0.0-beta.11
aliases: ["appearance", "font", "text size", "wallpaper", "glass"]
---

Open **Settings → Appearance**. Changes here affect this Android device. For navigation and message details, use [Chat & navigation](./12-chat-and-navigation.md).

![Start with Appearance for fonts and backgrounds. Navigation choices are one level back.](/screens/b11-look.webp "phone")

## Make a chat easier to read

1. Set the [theme](./02-themes.md) first. Enable **Monet colors** to reveal the palette and accent controls. In **Text size**, compare app text with message text, pick a chat preset and tap **Apply**. Use **Reset** if a layout becomes too crowded.
2. For a local font, open **Custom fonts → Import font**. Choose a font file you trust. Review chat text and code separately. **Remove imported font** restores the built-in choice.
3. Under **Chat wallpaper**, try a scene or **Choose picture**. AntiGem keeps a copy on the phone. Adjust **Fade** and **Soften the picture**. Pick **None** for a plain background.
4. If motion is distracting, open **Glass & motion**, switch off **Menu expansion** and use **Try menu**. Set **Blur strength** to zero to turn glass off. Android and some editor or private surfaces can keep a solid background.

For an animated companion, start with [Show pet](/docs/power-features/pets/). Select a pet before opening its editor. Overlay access is optional and separate from showing it in AntiGem.

:::gallery
![Compare App and Chat separately, then review the preview.](/screens/b11-text-size.webp "phone")

![Choose a target first. An imported font can apply to the editor separately from chat.](/screens/b11-fonts.webp "frame")
:::

<!-- release reference -->

## Chat wallpaper

**On this screen** Preview · Follow light and dark mode · Background · Choose picture · Fade · None · My picture · Autumn Leaves · Deep Sea · Desert Dawn · Dune Night · Ember Peaks · Firefly Forest · Green Meadow · Lavender Fields · Moonlit Lake · Mountain Mist · Nebula · Neon Skyline · Ocean Dusk · Seaside · Starry Night · Sunny Sky · Twilight Peaks · Winter Night

- **Soften the picture** — A light blur, so a busy picture doesn't compete with the text

## Custom fonts

**On this screen** Import font · Replace font · Remove imported font

- **Terminal font** — Use a monospace font to keep columns aligned. Imported fonts are saved to \~/.termux/font.ttf.
- **App font** — Menus, settings, navigation and dialogs
- **Chat font** — Messages and the composer. Code in chat keeps JetBrains Mono.
- **Code editor font** — Code and line numbers. A monospace font keeps indentation aligned.

## Glass & motion

**On this screen** Preview · Try menu · Reset glass adjustments

- **Menu expansion** — Expand menus from the button. Turn off for a lighter fade and zoom.
- **Blur strength** — 100% is the default. Set to 0% to turn off Glass effects.
- **Glass effects** — Blur content behind headers, chat controls and menus. Turn off for smoother scrolling.
- **Translucent message box** — Show the background behind the message box when it is collapsed.
- **Translucent chat header** — Show the background behind the chat title and project.
- **Liquid glass** — Bends the background around glass edges. May cause severe lag.
- **Edge refraction** — Refraction bends the sun’s rings at the edge of the glass.
- **Color saturation** — Saturation changes the intensity of the sunset colors.
- **Surface tint** — Tint adds more of your theme’s surface color behind the text.

## Pets

**On this screen** Show now

- **Show pet** — Drag, fling, tap, double-tap or long-press it. It reacts while the agent works.

### Pets → Add a pet

**On this screen** Agent · Copy prompt · Your pet · Start chat

- **Import a pack** — Import a compatible pet ZIP.
- **Make one with AI** — Describe it, an agent draws it

### Pets → Behavior

**On this screen** Tricks on its own · Bubble time · Vibrate on touch · Opacity · Restore pet defaults · Size · Falls asleep when left alone · Speech bubbles

- **React to the agent** — Thinks while the agent works and celebrates when it finishes
- **Effects** — Hearts, sparkles and each pet's own effects (foxfire, snow, bubbles…)
- **Hide while typing** — Out of the way while the keyboard is open
- **Wander around** — Off: it stays where you put it

### Pets → My pets

Try its moves, pick its colors and name

### Pets → My pets → Customize pet

Try its moves, pick its colors and name

**On this screen** Name · Brightness · Delete · Export · Hue · Face the other way · Reset colour · Saturation · Speed · What it does while agents work · Colors · Reset its look and name · Size · State animations · Try action

### Pets → Outside the app

**On this screen** Allow · Double-tap · When

- **Show over other apps** — Stays on the home screen and over other apps after you leave AntiGem. Only the pet itself takes touches.

### Pets → Pet Store

**On this screen** + Add source · Open on GitHub · Refresh · All · Manage sources · Sources

- **Make your own pet** — These pets live in the AntiGem Pets repository on GitHub. See how to make one and share yours there.

### Pets → Power

**On this screen** Picture pets while an agent works · Goes still after · Frame rate while floating · Frame rate while moving

- **Power** — Lower frame rates save battery. Higher rates make movement smoother.

## Text size

**On this screen** Apply · Reset · Chat text presets

- **App text size** — Settings, lists, menus and dialogs. Chat messages keep their own size. Apply restarts the screen once.
- **Chat text size** — Scales messages, markdown, and code blocks

## Theme & colors

**On this screen** Color Theme · Accent color · Pure black in dark mode · Palette style

- **Monet colors** — Build a palette from your system colors or a saved accent.
