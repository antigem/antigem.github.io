---
title: "Make a readable theme for your phone"
sidebar: "Make a theme"
description: "Combine a light or dark mode, accent palette and wallpaper. Apply the same color options from an agent using the Theme tool."
updated: 3.0.0-beta.11
---

Try a dark teal background with a quiet accent, then adjust the parts that affect readability. You can do this entirely in **Settings → Appearance**. Changes appear as you make them. Note your original choices first if you want to switch back.

## Choose the colors

1. Open **Appearance → Theme & colors**. Choose the **Dark** preview or select **Color Theme → Dark**.
2. Turn on **Monet colors**. This reveals **Palette style**, **Accent color** and **Pure black in dark mode**.
3. Choose **Palette style → Tonal Spot** and **Accent color → Teal**. Look at the preview and sample colors. Return to a chat and check a button, a selected item and an ordinary paragraph.
4. For a black canvas, enable **Pure black in dark mode**. For a stronger accent, try **Vibrant**. For less color, try **Neutral** or **Monochrome**.
5. Reopen **Theme & colors** and try **Light** too. Choose **System** if you want AntiGem to follow Android. The quick panel labels this choice **Auto**.

For faster changes, open the chat sidebar and tap **Options → Themes**. Change **Light**, **Dark** or **Auto** with the sidebar still visible. Scroll the panel to the palette settings. Close the panel with **×** or Back.

### Choose a palette style and accent

The **accent** is the starting color. **Palette style** controls how it spreads through the interface. Try **Expressive**, **Rainbow**, **Fruit Salad**, **Fidelity**, **Content** or **CMF** with the same accent to compare them.

Choose **System** as the accent to follow supported Android colors. On versions before Android 12, the system accent falls back to blue. For the same starting color across devices, choose one of **Blue**, **Purple**, **Pink**, **Red**, **Orange**, **Yellow**, **Green** or **Teal**.

![Compare Light and Dark before changing the palette.](/screens/b11-theme.webp "phone")

## Add a wallpaper

Open **Appearance → Chat wallpaper**. Scroll below **Fade** and tap a scene such as **Moonlit Lake**. A checkmark identifies the active choice. Use **Follow light and dark mode** for **Mountain Mist** in light mode and **Nebula** in dark mode. **None** returns to plain chat.

Use **Choose picture** for your own image. AntiGem keeps a local copy under **My picture**. Adjust **Fade** until messages and icons remain clear. The photo and built-in scenes have separate fade settings. **Soften the picture** can reduce distracting details.

:::gallery
![Test the scene behind the composer. Fade changes its visibility.](/screens/b11-wallpaper.webp "frame")

![Compare the sample with and without glass effects.](/screens/b11-glass.webp "frame")
:::

## Make the message box easier to read

Under **Appearance → Glass & motion**, switch **Translucent chat header** and **Translucent message box** independently. Turn either off for a solid surface. The expanded text editor stays solid.

**Glass effects** adds blur on supported devices. Try a small **Blur strength** first. At 0%, the effect turns off. **Liquid glass** can introduce lag. If it is available, compare **Edge refraction**, **Color saturation** and **Surface tint** in the preview. Use **Reset glass adjustments** if needed. For simpler menus, turn off **Menu expansion** and tap **Try menu**.

If paragraphs still feel cramped, adjust **Appearance → Text size**. App and chat text sizes are independent. For font controls see [Appearance](/docs/settings/appearance/).

## Ask an agent to apply colors

1. Choose an enabled coding agent. Open **Settings → Agents → that agent → MCP servers** and add the **Theme** preset. Save and wait for the connection. See [Built-in MCP servers](/docs/tools-and-extensions/built-in-mcp-servers/) if your agent uses a different preset list.
2. Start a new chat with that same agent. Ask “Use the Theme tools to list my current mode, palette, accent and pure-black preference. Leave everything as it is.” Keep the reply for later.
3. Ask “Use the Theme tool to choose Dark mode, enable Monet colors, set Tonal Spot with a Teal accent, and keep pure black off. Leave the other settings alone.”
4. Review any tool request. Open **Theme & colors** and compare the selections with the request. For a follow-up, ask “Change only the palette style to Vibrant.”

This version changes the available color settings directly. Keep a short list of mode, palette, accent and pure-black choices to reproduce a favorite combination. Choose the chat wallpaper separately in **Appearance → Chat wallpaper**.

## Undo changes or fix a missing option

- **Palette options disappeared.** Turn **Monet colors** back on. Turning it off returns to the base colors.
- **The accent seems unchanged.** Check whether **Monochrome** is selected. Try **Tonal Spot** and a named color.
- **The chat still has a picture in dark mode.** Set **Chat wallpaper → None**. Check **Pure black in dark mode** with both Monet and Dark active.
- **No glass preview.** Blur depends on Android 13 or later, runtime shader support and a hardware-accelerated window. Use the solid header and message box if unavailable.
- **The agent can't change the theme.** Confirm **Theme** is connected for the active agent. Ask it to list the available options first. The direct controls in **Theme & colors** work without an agent.
