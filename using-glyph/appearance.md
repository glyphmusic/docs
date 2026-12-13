---
description: Language, text size, colour themes, the background visualizer, ASCII effects, performance mode, animations (GPU or CPU) and the mini player.
---

# Appearance

Everything here is under **Settings › Appearance**.

| Setting | What it does |
| --- | --- |
| Language | the interface language; empty follows your system |
| Text size | Small, Normal, Large or Extra large text in lists, headings and bars |
| Motion | **System** follows your device setting, **Reduced** keeps animations short, **Normal** always plays them. Only on this device |
| Background visualizer | the shape of the glow behind the app (see below) |
| Glow strength | how strongly the glow shows behind the interface |
| Music reaction | how strongly the glow moves with the music |
| Show covers as ASCII art | draws covers through the ASCII ramp: in lists, folders and Now Playing |
| Colour theme | accent colour and background while no song brings its own colours; [plugins](plugins.md) add more |
| ASCII effects | text and pictures decode in, loading placeholders shimmer as ASCII; off by default with reduced motion |
| Mini player | a slim bar or a card with a big cover |
| Performance | **Full effects** or **Performance mode** (see below) |
| Animations | **Graphics card (GPU)** or **Processor (CPU)** draws the background (see below). With **Advanced** on. |
| Save power in the background | pauses the glow and background videos when you switch windows. With **Advanced** on. |
| Startup animation | streams of light form the logo when Glyph starts. With **Advanced** on. |

## Background visualizer

The glow behind Glyph has four shapes: **Beam**, **Band**, **Sunrise** and
**Horizon**. With **Automatic (per song)** every song picks one; choose a shape
to keep your favourite for every song and page. The colours still change with
each song.

**Solid** shows one plain colour instead of a glow. When it is picked, a
**Colour** row lets you choose it: the theme's own colour, a few dark ones, or
any colour you like.

## Background picture

Put your own picture behind Glyph instead of the glow:

- **Add picture** picks a PNG, JPEG or WebP file. Glyph makes big pictures
  smaller (at most 3840 pixels wide) and keeps a copy, so the original file can
  move or go away.
- Click a picture to show it, or **Glow** to go back to the glow. Picking a
  glow shape also brings the glow back.
- **Darken** makes the picture darker so text stays easy to read. **Blur**
  makes it soft (40 % at the start).
- Hover a picture and click **×** to remove it. Up to 40 pictures.
- [Plugins](plugins.md) can bring pictures too; they show the plugin's name
  below them and go away with the plugin.

- **Text contrast**: *Auto* switches the text between light and dark to fit
  how bright the picture is; *Light* and *Dark* keep one.

Signed in, your pictures are saved with your account (needs server 0.13.2 or
newer) and show up on all your devices. They count toward your account
storage, up to 4 MB per picture. Signed out, they stay on this device; in the
browser player they are kept in the browser.

## Text size

Text size changes the text, not the layout: buttons, covers and spacing keep
their size. Each device keeps its own text size; it is not synced.

## Performance mode

**Performance mode** reduces the work Glyph does on older computers,
laptops on battery and phones. The glow and its ASCII characters move together
at a target of 60 fps with **Full effects** and 24 fps in **Performance mode**.

* Glyph draws the background on a coarser grid.
* Text and pictures appear without the decode effect. ASCII loading placeholders stay still.
* Panels and dialogs no longer blur what is behind them.

The colours and shapes stay the same. On first start, Glyph checks your device
and recommends either full effects or performance mode. Each device keeps its
own choice; it is not synced.

## Animations

**Animations** chooses who draws the moving background:

* **Graphics card (GPU)**, the default: the graphics card draws the glow and
  its characters, so the processor stays almost free. A device whose graphics
  card cannot do it (no WebGL 2) uses the processor instead, and the setting
  says so.
* **Processor (CPU)**: the processor draws everything, without the graphics
  card. Pick this when the background flickers, stays black or looks wrong. It
  uses more power.

When GPU rendering starts, Glyph runs a quick self-check against the processor's
result. If a graphics driver draws a black or broken frame, Glyph switches to
**Processor (CPU)** automatically, tells you, and locks GPU mode on that device
until you click **Try again** under **Settings › Appearance › Animations** (with **Advanced** on).

Both look the same, and the change takes effect at once. It works together
with performance mode. Each device keeps its own choice; it is not synced.
